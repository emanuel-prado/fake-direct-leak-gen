import type { GeneratedThread } from "../../generation/types";

export const buildRewritePrompt = (thread: GeneratedThread): string => JSON.stringify({
  task: "Rewrite only the body text of this fictional parody gaming rumor thread.",
  rules: [
    "Return JSON only as an array of objects with exactly the supplied id and a rewritten body.",
    "Keep every factual claim, game title, codename, date, relationship, and uncertainty unchanged.",
    "Do not add real people, real-world accusations, harassment, threats, slurs, hate, sexual content, or targeting.",
    "Keep the tone playful: skepticism, contradictions, harmless jokes, overconfidence, and backpedaling.",
    "Keep each body under 1800 characters and preserve reply markers such as >>123.",
  ],
  items: thread.items.map(({ id, role, body }) => ({ id, role, body })),
});
