import { createSignal } from "solid-js";
import type { GeneratedThread, GenerationOptions } from "../generation/types";
import { createShareUrl } from "../generation/shareState";
import { renderThreadAsText } from "../renderers/imageboardThread";

type Props = { thread: GeneratedThread; options: GenerationOptions };

export default function ShareControls(props: Props) {
  const [status, setStatus] = createSignal("");
  const url = () => createShareUrl({ seed: props.thread.seed, options: props.options });
  const report = (message: string) => {
    setStatus(message);
    window.setTimeout(() => setStatus(""), 2_000);
  };

  const copyResult = async () => {
    try {
      await navigator.clipboard.writeText(`${renderThreadAsText(props.thread)}\n\nReplay: ${url()}`);
      report("Thread copied.");
    } catch {
      report("Clipboard permission was denied.");
    }
  };

  const share = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: "Fake Direct rumor thread", text: "A fake/parody generated rumor thread.", url: url() });
        report("Shared.");
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url());
      report("Replay link copied.");
    } catch {
      report("Could not copy the replay link.");
    }
  };

  return (
    <div class="thread-actions">
      <button class="secondary" type="button" onClick={copyResult}>Copy thread</button>
      <button class="secondary" type="button" onClick={share}>Share replay</button>
      <span class="status" role="status">{status()}</span>
    </div>
  );
}
