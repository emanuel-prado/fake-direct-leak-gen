import type { KnowledgeAtom } from "../simulation/knowledgeAtom";
import type { ConversationPlan, PlannedThreadItem } from "../simulation/conversationPlan";
import type { SpeakerProfile } from "../simulation/speakerProfile";
import type { ThreadAct } from "../simulation/dialogueAct";
import type { Showcase } from "./generateShowcase";
import type { GenerationOptions } from "./types";
import { SeededRng } from "./rng";

const actsByChaos: Record<GenerationOptions["chaos"], ThreadAct[]> = {
  low: ["skeptical_reply", "source_request", "believer_reply", "fake_correction", "closing_grain_of_salt"],
  medium: ["skeptical_reply", "joke_reply", "source_request", "overreaction", "contradiction", "believer_reply", "backpedal", "closing_grain_of_salt"],
  high: ["overreaction", "joke_reply", "contradiction", "fake_correction", "backpedal", "skeptical_reply", "believer_reply", "source_request", "closing_grain_of_salt"],
};

const formatTimestamp = (date: Date): string => {
  const pad = (value: number) => value.toString().padStart(2, "0");
  const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  return `${pad(date.getUTCMonth() + 1)}/${pad(date.getUTCDate())}/${pad(date.getUTCFullYear() % 100)}(${weekdays[date.getUTCDay()]}) ${pad(date.getUTCHours())}:${pad(date.getUTCMinutes())}:${pad(date.getUTCSeconds())}`;
};

export const planThread = (
  seed: string,
  showcase: Showcase,
  atoms: KnowledgeAtom[],
  speakers: SpeakerProfile[],
  options: GenerationOptions,
): ConversationPlan => {
  const rng = new SeededRng(`${seed}:plan`);
  const base = Date.UTC(2025, 0, 1) + rng.int(0, 1825) * 86_400_000 + rng.int(8 * 60, 22 * 60) * 60_000;
  const firstPostNumber = rng.int(410_000, 899_000);
  const items: PlannedThreadItem[] = [{
    id: "post-op",
    act: "leak_opening",
    speaker: speakers[0],
    timestamp: formatTimestamp(new Date(base)),
    postNumber: firstPostNumber,
  }];
  const acts = rng.shuffle(actsByChaos[options.chaos].filter((act) => act !== "closing_grain_of_salt"));
  const commentAtoms = atoms.filter((atom) => atom.category !== "release_date");
  let elapsedSeconds = 0;

  for (let index = 0; index < options.commentCount; index += 1) {
    elapsedSeconds += rng.int(13, 58);
    const isLast = index === options.commentCount - 1;
    items.push({
      id: `post-${index + 1}`,
      act: isLast ? "closing_grain_of_salt" : acts[index % acts.length],
      speaker: speakers[index + 1],
      atom: rng.pick(commentAtoms),
      replyToId: index > 2 && rng.bool(0.28) ? `post-${rng.int(1, index)}` : "post-op",
      timestamp: formatTimestamp(new Date(base + elapsedSeconds * 1000)),
      postNumber: firstPostNumber + index + 1,
    });
  }

  return {
    seed,
    title: showcase.title,
    codename: showcase.codename,
    showcaseMinutes: showcase.minutes,
    atoms,
    items,
  };
};
