import type { KnowledgeAtom } from "./knowledgeAtom";
import type { SpeakerProfile } from "./speakerProfile";
import type { ThreadAct } from "./dialogueAct";

export type PlannedThreadItem = {
  id: string;
  act: ThreadAct;
  speaker: SpeakerProfile;
  atom?: KnowledgeAtom;
  replyToId?: string;
  timestamp: string;
  postNumber: number;
};

export type ConversationPlan = {
  seed: string;
  title: string;
  codename: string;
  showcaseMinutes: number;
  atoms: KnowledgeAtom[];
  items: PlannedThreadItem[];
};
