import type { FranchiseId } from "../content/franchises";
import type { ConversationPlan } from "../simulation/conversationPlan";

export type GenerationMode = "classic" | "local-ai";
export type SeedMode = "random" | "deterministic";
export type Plausibility = "credible" | "balanced" | "wishful";
export type ChaosLevel = "low" | "medium" | "high";
export type NoiseLevel = "clean" | "light" | "messy";

export type GenerationOptions = {
  selectedFranchises: FranchiseId[];
  plausibility: Plausibility;
  chaos: ChaosLevel;
  commentCount: number;
  noise: NoiseLevel;
};

export type ThreadItem = {
  id: string;
  role: "op" | "comment";
  speakerId: string;
  speakerLabel: string;
  timestamp: string;
  postNumber: number;
  body: string;
  replyToId?: string;
  confidence?: number;
};

export type GeneratedThread = {
  seed: string;
  modeUsed: GenerationMode;
  title: string;
  plan: ConversationPlan;
  items: ThreadItem[];
  warning?: string;
};
