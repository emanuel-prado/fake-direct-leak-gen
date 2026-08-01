export type KnowledgeCategory = "announcement" | "hardware" | "release_date" | "developer" | "rumor" | "contradiction";
export type TruthStatus = "true_in_generated_world" | "misunderstood" | "fake" | "uncertain";

export type KnowledgeAtom = {
  id: string;
  subject: string;
  category: KnowledgeCategory;
  truthStatus: TruthStatus;
  importance: number;
  secrecy: number;
  tags: string[];
  detail: string;
};
