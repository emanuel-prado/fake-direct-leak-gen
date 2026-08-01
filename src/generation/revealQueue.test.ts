import { describe, expect, it } from "vitest";
import { nextVisibleCount } from "./revealQueue";

describe("comment reveal", () => {
  it("advances visibility without touching generated content", () => {
    const bodies = Object.freeze(["op", "reply one", "reply two"]);
    let visible = 1;
    visible = nextVisibleCount(visible, bodies.length);
    expect(bodies.slice(0, visible)).toEqual(["op", "reply one"]);
    expect(bodies).toEqual(["op", "reply one", "reply two"]);
    expect(nextVisibleCount(visible, bodies.length)).toBe(3);
    expect(nextVisibleCount(3, bodies.length)).toBe(3);
  });
});
