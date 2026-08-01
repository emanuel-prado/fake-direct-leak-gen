import { Show } from "solid-js";
import type { ModelState } from "../ai/localAiProvider";
import ModelStatus from "./ModelStatus";

type Props = { state: ModelState };

export default function LocalAiDisclaimer(props: Props) {
  return (
    <aside class="ai-disclaimer">
      <strong>Local AI is optional and experimental.</strong>
      It runs in this browser through WebLLM/WebGPU. No backend or API key is used. Browser and device support varies, and the first model load can take time. Classic mode always works.
      <Show when={props.state.phase !== "idle"}><ModelStatus state={props.state} /></Show>
    </aside>
  );
}
