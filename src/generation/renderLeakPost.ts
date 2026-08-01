import { closers, sourceExcuses, sourceOpeners } from "../content/leakPhrases";
import type { ConversationPlan } from "../simulation/conversationPlan";
import type { NoiseLevel } from "./types";
import { SeededRng } from "./rng";

const addNoise = (body: string, seed: string, noise: NoiseLevel): string => {
  if (noise === "clean") return body;
  const rng = new SeededRng(seed);
  const chance = noise === "light" ? 0.18 : 0.45;
  if (!rng.bool(chance)) return body;
  const substitutions: [RegExp, string][] = [
    [/\bthe\b/i, "teh"], [/\brelease\b/i, "relese"], [/\bapparently\b/i, "aparently"], [/\bbecause\b/i, "becuase"],
  ];
  const [pattern, replacement] = rng.pick(substitutions);
  return body.replace(pattern, replacement);
};

export const renderLeakPost = (plan: ConversationPlan, noise: NoiseLevel): string => {
  const rng = new SeededRng(`${plan.seed}:render-op`);
  const announcementAtoms = plan.atoms.filter((atom) => atom.category === "announcement");
  const releases = new Map(plan.atoms.filter((atom) => atom.category === "release_date").map((atom) => [atom.subject, atom.detail]));
  const hardware = plan.atoms.find((atom) => atom.category === "hardware");
  const specific = plan.atoms.find((atom) => atom.id === "atom-useless-detail");
  const bullets = announcementAtoms.map((atom) => `• ${atom.detail} ${releases.get(atom.subject) ?? ""}`.trim());
  const sections = [
    rng.pick(sourceOpeners),
    rng.pick(sourceExcuses),
    `Show is around ${plan.showcaseMinutes - 1}–${plan.showcaseMinutes + 2} minutes. Mostly software.`,
    hardware?.detail,
    "Things I heard:",
    bullets.join("\n"),
    specific?.detail,
    `Final item is labeled internally as “${plan.codename}.”`,
    rng.pick(closers),
  ].filter(Boolean);
  return addNoise(sections.join("\n\n"), `${plan.seed}:noise-op`, noise);
};
