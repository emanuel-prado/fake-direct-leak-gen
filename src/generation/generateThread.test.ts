import { describe, expect, it } from "vitest";
import { generateThread } from "./generateThread";
import type { GenerationOptions } from "./types";

const options: GenerationOptions = {
  selectedFranchises: ["metroid", "zelda", "kirby"],
  plausibility: "balanced",
  chaos: "medium",
  commentCount: 7,
  noise: "light",
};

describe("deterministic thread generation", () => {
  it("returns identical structured and rendered output for identical inputs", () => {
    expect(generateThread("VOLTAGE", options)).toEqual(generateThread("VOLTAGE", options));
  });

  it("canonicalizes franchise selection order", () => {
    const reversed = { ...options, selectedFranchises: [...options.selectedFranchises].reverse() };
    expect(generateThread("VOLTAGE", reversed)).toEqual(generateThread("VOLTAGE", options));
  });

  it("changes the thread when the seed changes", () => {
    expect(generateThread("VOLTAGE", options).items).not.toEqual(generateThread("MANGO", options).items);
  });

  it("creates one OP and exactly the requested number of comments", () => {
    const thread = generateThread("count", options);
    expect(thread.items[0].role).toBe("op");
    expect(thread.items.filter((item) => item.role === "comment")).toHaveLength(options.commentCount);
  });

  it("clamps comment counts to the supported range", () => {
    expect(generateThread("low", { ...options, commentCount: 1 }).items).toHaveLength(5);
    expect(generateThread("high", { ...options, commentCount: 99 }).items).toHaveLength(13);
  });
});
