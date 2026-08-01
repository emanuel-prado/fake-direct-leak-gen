import { For } from "solid-js";
import { franchises, type FranchiseId } from "../content/franchises";

type Props = {
  selected: readonly FranchiseId[];
  onToggle: (id: FranchiseId) => void;
};

export default function FranchisePicker(props: Props) {
  return (
    <fieldset class="fieldset">
      <legend>Favorite franchises</legend>
      <div class="franchises">
        <For each={franchises}>{(franchise) => (
          <label class="chip">
            <input
              type="checkbox"
              checked={props.selected.includes(franchise.id)}
              onChange={() => props.onToggle(franchise.id)}
            />
            <span>{franchise.label}</span>
          </label>
        )}</For>
      </div>
      <p class="field__help">Favorites are weighted preferences, not guarantees. Surprise picks increase with chaos.</p>
    </fieldset>
  );
}
