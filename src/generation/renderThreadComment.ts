import { commentPhrases } from "../content/commentPhrases";
import type { PlannedThreadItem } from "../simulation/conversationPlan";
import type { NoiseLevel } from "./types";
import { SeededRng } from "./rng";

const typo = (body: string, rng: SeededRng, noise: NoiseLevel): string => {
  if (noise === "clean" || !rng.bool(noise === "light" ? 0.12 : 0.38)) return body;
  return body.replace(/\b(really|apparently|believable|because)\b/i, (word) => ({
    really: "realy", apparently: "aparently", believable: "beleivable", because: "becuase",
  }[word.toLowerCase()] ?? word));
};

export const renderThreadComment = (
  item: PlannedThreadItem,
  referencedPostNumber: number,
  seed: string,
  noise: NoiseLevel,
): string => {
  if (item.act === "leak_opening" || item.act === "claim" || item.act === "specific_detail") return "";
  const rng = new SeededRng(`${seed}:render:${item.id}`);
  let body = rng.pick(commentPhrases[item.act]);
  if (item.act === "contradiction" && item.atom) body = `${item.atom.subject}?\n${body}`;
  if (item.act === "fake_correction" && item.atom?.category === "announcement") body = `${body}\nThe slide says ${item.atom.subject}.`;
  return typo(`>>${referencedPostNumber}\n${body}`, rng, noise);
};
