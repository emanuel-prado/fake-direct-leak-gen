import type { GeneratedThread } from "../generation/types";

export const renderThreadAsText = (thread: GeneratedThread): string => {
  const header = "FAKE / PARODY — generated rumor thread";
  return [header, `Seed: ${thread.seed}`, "", ...thread.items.map((item) =>
    `${item.speakerLabel} ${item.timestamp} No.${item.postNumber}\n${item.body}`,
  )].join("\n\n");
};
