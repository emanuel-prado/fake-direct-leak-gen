import { describe, expect, it } from "vitest";
import { hashSeed, SeededRng } from "./rng";

describe("seeded RNG", () => {
  it("produces a stable sequence for the same string seed", () => {
    const first = new SeededRng("voltage");
    const second = new SeededRng("voltage");
    expect([first.next(), first.next(), first.next()]).toEqual([second.next(), second.next(), second.next()]);
    expect(hashSeed("voltage")).toBe(3784531813);
  });

  it("does not collapse different seeds", () => {
    expect(new SeededRng("one").next()).not.toBe(new SeededRng("two").next());
  });
});
