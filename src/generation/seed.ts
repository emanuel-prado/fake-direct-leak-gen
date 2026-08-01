const DEFAULT_SEED = "direct-001";

export const normalizeSeed = (seed: string): string => seed.trim().slice(0, 64) || DEFAULT_SEED;

export const createRandomSeed = (): string => {
  const values = new Uint32Array(2);
  crypto.getRandomValues(values);
  return Array.from(values, (value) => value.toString(16).padStart(8, "0")).join("");
};
