import { isFranchiseId, type FranchiseId } from "../content/franchises";
import type { ChaosLevel, GenerationOptions, NoiseLevel, Plausibility } from "./types";

const plausibilities: Plausibility[] = ["credible", "balanced", "wishful"];
const chaosLevels: ChaosLevel[] = ["low", "medium", "high"];
const noiseLevels: NoiseLevel[] = ["clean", "light", "messy"];

export type ShareState = { seed: string; options: GenerationOptions };

export const parseShareState = (search: string): ShareState | undefined => {
  const params = new URLSearchParams(search);
  const seed = params.get("seed")?.trim();
  if (!seed) return undefined;
  const selectedFranchises = (params.get("f") ?? "").split(",").filter(isFranchiseId) as FranchiseId[];
  if (selectedFranchises.length === 0) return undefined;
  const plausibilityValue = params.get("p") as Plausibility;
  const chaosValue = params.get("c") as ChaosLevel;
  const noiseValue = params.get("n") as NoiseLevel;
  const parsedComments = Number(params.get("comments"));
  return {
    seed: seed.slice(0, 64),
    options: {
      selectedFranchises: [...new Set(selectedFranchises)].sort(),
      plausibility: plausibilities.includes(plausibilityValue) ? plausibilityValue : "balanced",
      chaos: chaosLevels.includes(chaosValue) ? chaosValue : "medium",
      noise: noiseLevels.includes(noiseValue) ? noiseValue : "light",
      commentCount: Number.isFinite(parsedComments) ? Math.min(12, Math.max(4, Math.round(parsedComments))) : 6,
    },
  };
};

export const createShareUrl = (state: ShareState, location: Location = window.location): string => {
  const url = new URL(location.href);
  url.search = "";
  url.hash = "";
  url.searchParams.set("seed", state.seed);
  url.searchParams.set("f", [...state.options.selectedFranchises].sort().join(","));
  url.searchParams.set("p", state.options.plausibility);
  url.searchParams.set("c", state.options.chaos);
  url.searchParams.set("n", state.options.noise);
  url.searchParams.set("comments", state.options.commentCount.toString());
  return url.toString();
};
