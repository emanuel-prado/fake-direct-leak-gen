import type { FranchiseId } from "../content/franchises";
import type { SpeakerArchetype, SpeakerProfile } from "../simulation/speakerProfile";
import type { GenerationOptions } from "./types";
import { SeededRng } from "./rng";

const archetypes: SpeakerArchetype[] = [
  "skeptic", "believer", "joke_reply", "fake_insider", "retail_employee",
  "localization_contractor", "nostalgia_poster", "console_warrior",
];

const profile = (
  id: string, archetype: SpeakerArchetype, rng: SeededRng, favorites: readonly FranchiseId[], typoRate: number,
): SpeakerProfile => ({
  id,
  displayName: archetype === "mod_warning" ? "Moderator" : "Anonymous",
  archetype,
  confidence: rng.int(25, 98),
  honesty: archetype === "fake_insider" ? rng.int(5, 35) : rng.int(35, 95),
  attentionToDetail: rng.int(20, 95),
  cloutChasing: archetype === "fake_insider" ? rng.int(75, 100) : rng.int(10, 80),
  nostalgiaBias: archetype === "nostalgia_poster" ? rng.int(80, 100) : rng.int(10, 75),
  typoRate,
  favoriteTopics: rng.shuffle(favorites).slice(0, Math.min(2, favorites.length)),
  trustScore: rng.int(5, 80),
  previousClaims: [],
});

export const createThreadSpeakers = (seed: string, options: GenerationOptions): SpeakerProfile[] => {
  const rng = new SeededRng(`${seed}:speakers`);
  const typoRate = options.noise === "clean" ? 0 : options.noise === "light" ? 0.025 : 0.075;
  const speakers = [profile("speaker-op", "original_poster", rng, options.selectedFranchises, typoRate)];
  const shuffled = rng.shuffle(archetypes);
  for (let index = 0; index < options.commentCount; index += 1) {
    speakers.push(profile(`speaker-${index + 1}`, shuffled[index % shuffled.length], rng, options.selectedFranchises, typoRate));
  }
  return speakers;
};
