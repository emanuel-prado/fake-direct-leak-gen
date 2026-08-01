import type { GeneratedThread } from "../generation/types";
import { buildRewritePrompt } from "./promptBuilder";

export type ModelPhase = "idle" | "checking" | "loading" | "ready" | "rewriting" | "unavailable" | "error";
export type ModelState = { phase: ModelPhase; progress: number; message: string };
export type ModelStateListener = (state: ModelState) => void;

type Rewrite = { id: string; body: string };

const unsafeLanguage = /\b(kill yourself|kys|doxx(?:ed|ing)?|racial slur|hate crime|sexual assault)\b/i;

export const supportsLocalAi = (): boolean => typeof navigator !== "undefined" && "gpu" in navigator;

const parseRewrites = (raw: string, thread: GeneratedThread): Rewrite[] | undefined => {
  try {
    const cleaned = raw.trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
    const parsed = JSON.parse(cleaned) as unknown;
    if (!Array.isArray(parsed) || parsed.length !== thread.items.length) return undefined;
    const expectedIds = new Set(thread.items.map((item) => item.id));
    const rewrites = parsed.filter((item): item is Rewrite =>
      typeof item === "object" && item !== null &&
      typeof (item as Rewrite).id === "string" &&
      typeof (item as Rewrite).body === "string",
    );
    if (rewrites.length !== thread.items.length || new Set(rewrites.map((item) => item.id)).size !== rewrites.length) return undefined;
    if (rewrites.some((item) => !expectedIds.has(item.id) || !item.body.trim() || item.body.length > 2_000 || unsafeLanguage.test(item.body))) return undefined;

    const originalById = new Map(thread.items.map((item) => [item.id, item]));
    for (const rewrite of rewrites) {
      const original = originalById.get(rewrite.id);
      if (!original) return undefined;
      const replyMarker = original.body.match(/>>\d+/)?.[0];
      if (replyMarker && !rewrite.body.includes(replyMarker)) return undefined;
    }
    const op = rewrites.find((item) => item.id === "post-op");
    if (!op || !op.body.includes(thread.plan.codename)) return undefined;
    return rewrites;
  } catch {
    return undefined;
  }
};

export const rewriteWithLocalAi = async (
  thread: GeneratedThread,
  onState: ModelStateListener,
  signal?: AbortSignal,
): Promise<GeneratedThread> => {
  onState({ phase: "checking", progress: 0, message: "" });
  if (!supportsLocalAi()) {
    const message = "WebGPU is unavailable in this browser or device.";
    onState({ phase: "unavailable", progress: 0, message });
    return { ...thread, warning: message };
  }

  try {
    onState({ phase: "loading", progress: 0, message: "" });
    const { getEngine } = await import("./webllm/client");
    const engine = await getEngine((progress) => onState({ phase: "loading", progress, message: "" }));
    if (signal?.aborted) return thread;
    onState({ phase: "rewriting", progress: 1, message: "" });
    const response = await engine.chat.completions.create({
      messages: [
        { role: "system", content: "You safely rewrite fictional parody forum text and return strict JSON." },
        { role: "user", content: buildRewritePrompt(thread) },
      ],
      temperature: 0.65,
      max_tokens: 2_200,
    });
    if (signal?.aborted) return thread;
    const raw = response.choices[0]?.message?.content ?? "";
    const rewrites = parseRewrites(raw, thread);
    if (!rewrites) throw new Error("The local model returned an unsafe or malformed rewrite.");
    const byId = new Map(rewrites.map((item) => [item.id, item.body]));
    onState({ phase: "ready", progress: 1, message: "" });
    return {
      ...thread,
      modeUsed: "local-ai",
      items: thread.items.map((item) => ({ ...item, body: byId.get(item.id) ?? item.body })),
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Local AI failed to initialize.";
    onState({ phase: "error", progress: 0, message });
    return { ...thread, warning: message };
  }
};
