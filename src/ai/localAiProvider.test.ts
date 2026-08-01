import { describe, expect, it } from "vitest";
import { generateThread } from "../generation/generateThread";
import { rewriteWithLocalAi } from "./localAiProvider";

describe("Local AI fallback", () => {
  it("returns Classic output when WebGPU is unavailable", async () => {
    const classic = generateThread("fallback", {
      selectedFranchises: ["metroid"],
      plausibility: "balanced",
      chaos: "medium",
      commentCount: 4,
      noise: "light",
    });
    const states: string[] = [];
    const result = await rewriteWithLocalAi(classic, (state) => states.push(state.phase));
    expect(result.items).toEqual(classic.items);
    expect(result.modeUsed).toBe("classic");
    expect(result.warning).toMatch(/WebGPU/);
    expect(states).toEqual(["checking", "unavailable"]);
  });
});
