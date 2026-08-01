import { assignKnowledgeToSpeakers } from "./assignKnowledge";
import { createThreadSpeakers } from "./createThreadSpeakers";
import { generateKnowledgeAtoms } from "./generateKnowledgeAtoms";
import { generateShowcase } from "./generateShowcase";
import { mutateRumors } from "./mutateRumors";
import { planThread } from "./planThread";
import { renderLeakPost } from "./renderLeakPost";
import { renderThreadComment } from "./renderThreadComment";
import { normalizeSeed } from "./seed";
import type { GeneratedThread, GenerationOptions, ThreadItem } from "./types";

export const canonicalizeOptions = (options: GenerationOptions): GenerationOptions => ({
  ...options,
  selectedFranchises: [...new Set(options.selectedFranchises)].sort(),
  commentCount: Math.min(12, Math.max(4, Math.round(options.commentCount))),
});

export const generateThread = (rawSeed: string, rawOptions: GenerationOptions): GeneratedThread => {
  const seed = normalizeSeed(rawSeed);
  const options = canonicalizeOptions(rawOptions);
  const showcase = generateShowcase(seed, options);
  const speakers = createThreadSpeakers(seed, options);
  const baseAtoms = generateKnowledgeAtoms(showcase);
  const assignments = assignKnowledgeToSpeakers(baseAtoms, speakers, seed);
  const atoms = mutateRumors(baseAtoms, speakers, assignments, seed);
  const plan = planThread(seed, showcase, atoms, speakers, options);
  const numberById = new Map(plan.items.map((item) => [item.id, item.postNumber]));

  const items: ThreadItem[] = plan.items.map((item, index) => ({
    id: item.id,
    role: index === 0 ? "op" : "comment",
    speakerId: item.speaker.id,
    speakerLabel: item.speaker.displayName,
    timestamp: item.timestamp,
    postNumber: item.postNumber,
    body: index === 0
      ? renderLeakPost(plan, options.noise)
      : renderThreadComment(item, numberById.get(item.replyToId ?? "post-op") ?? plan.items[0].postNumber, seed, options.noise),
    replyToId: item.replyToId,
    confidence: item.speaker.confidence,
  }));

  return { seed, modeUsed: "classic", title: plan.title, plan, items };
};
