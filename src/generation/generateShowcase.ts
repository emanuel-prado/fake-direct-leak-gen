import { announcementDetails, hardwareClaims, releaseWindows, uselessSpecifics } from "../content/announcements";
import { codenames } from "../content/codenames";
import { franchiseById, franchises, type FranchiseId } from "../content/franchises";
import { foodSubtitles, remakeLabels, titleSuffixes } from "../content/fakeTitles";
import type { ChaosLevel, GenerationOptions, Plausibility } from "./types";
import { SeededRng } from "./rng";

export type ShowcaseClaim = {
  id: string;
  franchiseId: FranchiseId;
  subject: string;
  detail: string;
  releaseWindow: string;
  importance: number;
  secrecy: number;
};

export type Showcase = {
  title: string;
  codename: string;
  minutes: number;
  claims: ShowcaseClaim[];
  uselessDetail: string;
  hardwareClaim?: string;
};

const adjacentWeight: Record<ChaosLevel, number> = { low: 0.15, medium: 0.55, high: 1.2 };
const claimCount: Record<Plausibility, [number, number]> = {
  credible: [4, 5], balanced: [5, 6], wishful: [6, 7],
};

const createSubject = (id: FranchiseId, rng: SeededRng, options: GenerationOptions): string => {
  const franchise = franchiseById.get(id);
  if (!franchise) return "an unannounced game";
  const base = rng.pick(franchise.titleBits);
  if (id === "kirby" && rng.bool(0.55)) return `${base}: ${rng.pick(foodSubtitles)}`;
  const suffixChance = options.plausibility === "credible" ? 0.28 : options.plausibility === "balanced" ? 0.55 : 0.78;
  if (!rng.bool(suffixChance) || id === "third-party" || id === "indies" || id === "retro") return base;
  const suffix = rng.bool(0.2) ? rng.pick(remakeLabels) : rng.pick(titleSuffixes);
  return `${base}: ${suffix}`;
};

export const generateShowcase = (seed: string, options: GenerationOptions): Showcase => {
  const rng = new SeededRng(`${seed}:showcase`);
  const selected = new Set(options.selectedFranchises);
  const [minimum, maximum] = claimCount[options.plausibility];
  const count = rng.int(minimum, maximum);
  const candidates = [...franchises];
  const chosen: FranchiseId[] = [];

  while (chosen.length < count && candidates.length > 0) {
    const picked = rng.weightedPick(candidates.map((entry) => ({
      value: entry.id,
      weight: selected.has(entry.id) ? 5 : adjacentWeight[options.chaos],
    })));
    chosen.push(picked);
    candidates.splice(candidates.findIndex((entry) => entry.id === picked), 1);
  }

  const claims = chosen.map((franchiseId, index) => ({
    id: `claim-${index + 1}`,
    franchiseId,
    subject: createSubject(franchiseId, rng, options),
    detail: rng.pick(announcementDetails),
    releaseWindow: rng.pick(releaseWindows),
    importance: rng.int(45, 100),
    secrecy: rng.int(30, 95),
  }));

  const hardwareChance = options.chaos === "high" ? 0.65 : options.chaos === "medium" ? 0.38 : 0.18;
  return {
    title: rng.pick(["Direct schedule leak", "Showcase rundown", "What I heard about the next presentation", "Save this post"]),
    codename: rng.pick(codenames),
    minutes: rng.int(34, 46),
    claims,
    uselessDetail: rng.pick(uselessSpecifics),
    hardwareClaim: rng.bool(hardwareChance) ? rng.pick(hardwareClaims) : undefined,
  };
};
