import { Show } from "solid-js";
import type { SeedMode } from "../generation/types";
import { createRandomSeed } from "../generation/seed";

type Props = {
  mode: SeedMode;
  seed: string;
  onModeChange: (mode: SeedMode) => void;
  onSeedChange: (seed: string) => void;
};

export default function SeedControls(props: Props) {
  return (
    <fieldset class="fieldset">
      <legend>Randomness</legend>
      <div class="segment">
        <label><input type="radio" name="seed-mode" checked={props.mode === "random"} onChange={() => props.onModeChange("random")} /><span>Random</span></label>
        <label><input type="radio" name="seed-mode" checked={props.mode === "deterministic"} onChange={() => props.onModeChange("deterministic")} /><span>Use seed</span></label>
      </div>
      <Show when={props.mode === "deterministic"}>
        <div class="seed-row" style={{ "margin-top": "8px" }}>
          <input class="seed-input" aria-label="Seed" value={props.seed} maxlength={64} onInput={(event) => props.onSeedChange(event.currentTarget.value)} />
          <button class="icon-button" type="button" title="Create random seed" onClick={() => props.onSeedChange(createRandomSeed())}>↻</button>
        </div>
      </Show>
    </fieldset>
  );
}
