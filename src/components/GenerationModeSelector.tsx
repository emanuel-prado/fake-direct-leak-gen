import type { GenerationMode } from "../generation/types";

type Props = { value: GenerationMode; onChange: (value: GenerationMode) => void };

export default function GenerationModeSelector(props: Props) {
  return (
    <fieldset class="fieldset">
      <legend>Generation mode</legend>
      <div class="segment">
        <label><input type="radio" name="mode" checked={props.value === "classic"} onChange={() => props.onChange("classic")} /><span>Classic</span></label>
        <label><input type="radio" name="mode" checked={props.value === "local-ai"} onChange={() => props.onChange("local-ai")} /><span>Local AI</span></label>
      </div>
    </fieldset>
  );
}
