import type { KnowledgeAtom } from "./knowledgeAtom";

export type WorldState = {
  atoms: KnowledgeAtom[];
  codename: string;
  showcaseMinutes: number;
};
