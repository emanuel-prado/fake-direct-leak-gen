import { describe, expect, it } from "vitest";
import { createShareUrl, parseShareState, type ShareState } from "./shareState";

describe("share state", () => {
  it("round-trips the resolved seed and canonical options", () => {
    const source: ShareState = {
      seed: "repeat-me",
      options: {
        selectedFranchises: ["zelda", "metroid"],
        plausibility: "credible" as const,
        chaos: "low" as const,
        noise: "clean" as const,
        commentCount: 4,
      },
    };
    const location = { href: "https://example.test/fake-direct/index.html?old=1#ignored" } as Location;
    const url = createShareUrl(source, location);
    expect(parseShareState(new URL(url).search)).toEqual({
      ...source,
      options: { ...source.options, selectedFranchises: ["metroid", "zelda"] },
    });
  });

  it("rejects links without a seed or valid favorites", () => {
    expect(parseShareState("?seed=x&f=unknown")).toBeUndefined();
    expect(parseShareState("?f=zelda")).toBeUndefined();
  });
});
