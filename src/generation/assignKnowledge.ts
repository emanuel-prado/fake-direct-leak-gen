import type { KnowledgeAtom } from "../simulation/knowledgeAtom";
import type { SpeakerProfile } from "../simulation/speakerProfile";
import { SeededRng } from "./rng";

export type KnowledgeAssignment = Map<string, string[]>;

export const assignKnowledgeToSpeakers = (
  atoms: KnowledgeAtom[], speakers: SpeakerProfile[], seed: string,
): KnowledgeAssignment => {
  const rng = new SeededRng(`${seed}:knowledge`);
  const assignments: KnowledgeAssignment = new Map();
  for (const speaker of speakers) {
    const visible = speaker.archetype === "original_poster"
      ? atoms.map((atom) => atom.id)
      : rng.shuffle(atoms).slice(0, rng.int(1, Math.min(3, atoms.length))).map((atom) => atom.id);
    assignments.set(speaker.id, visible);
  }
  return assignments;
};
