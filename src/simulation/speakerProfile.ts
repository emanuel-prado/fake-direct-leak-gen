export type SpeakerArchetype =
  | "original_poster"
  | "skeptic"
  | "believer"
  | "console_warrior"
  | "fake_insider"
  | "retail_employee"
  | "localization_contractor"
  | "nostalgia_poster"
  | "mod_warning"
  | "joke_reply";

export type SpeakerProfile = {
  id: string;
  displayName: string;
  archetype: SpeakerArchetype;
  confidence: number;
  honesty: number;
  attentionToDetail: number;
  cloutChasing: number;
  nostalgiaBias: number;
  typoRate: number;
  favoriteTopics: string[];
  trustScore?: number;
  previousClaims?: string[];
};
