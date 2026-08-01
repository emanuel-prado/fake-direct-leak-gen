import { describe, expect, it } from "vitest";
import { createRandomSeed, normalizeSeed } from "./seed";

describe("seed handling", () => {
  it("creates fresh shareable random seeds", () => {
    const first = createRandomSeed();
    const second = createRandomSeed();
    expect(first).toMatch(/^[0-9a-f]{16}$/);
    expect(second).toMatch(/^[0-9a-f]{16}$/);
    expect(first).not.toBe(second);
  });

  it("normalizes blank and oversized visible seeds", () => {
    expect(normalizeSeed("   ")).toBe("direct-001");
    expect(normalizeSeed(`  ${"a".repeat(80)}  `)).toBe("a".repeat(64));
  });
});
