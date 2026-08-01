import type { KnowledgeAtom } from "../simulation/knowledgeAtom";
import type { SpeakerProfile } from "../simulation/speakerProfile";
import type { KnowledgeAssignment } from "./assignKnowledge";
import { SeededRng } from "./rng";

export const mutateRumors = (
  atoms: KnowledgeAtom[], speakers: SpeakerProfile[], assignments: KnowledgeAssignment, seed: string,
): KnowledgeAtom[] => {
  const rng = new SeededRng(`${seed}:mutations`);
  return atoms.map((atom) => {
    const likelyToDistort = speakers.some((speaker) =>
      assignments.get(speaker.id)?.includes(atom.id) && speaker.honesty < 35 && speaker.cloutChasing > 60,
    );
    if (!likelyToDistort || !rng.bool(0.45)) return atom;
    return { ...atom, truthStatus: rng.bool() ? "misunderstood" : "fake" };
  });
};
