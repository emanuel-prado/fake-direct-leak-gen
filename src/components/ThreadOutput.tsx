import type { GeneratedThread, GenerationOptions } from "../generation/types";
import CommentRevealQueue from "./CommentRevealQueue";
import ShareControls from "./ShareControls";

type Props = { thread: GeneratedThread; options: GenerationOptions };

export default function ThreadOutput(props: Props) {
  return (
    <section aria-live="polite">
      <div class="thread">
        <div class="thread__watermark">Fake / parody generated thread — not a real leak</div>
        <CommentRevealQueue items={props.thread.items} />
      </div>
      <ShareControls thread={props.thread} options={props.options} />
      <p class="status">Seed: <strong>{props.thread.seed}</strong> · {props.thread.modeUsed === "local-ai" ? "Local AI wording" : "Classic deterministic wording"}</p>
      {props.thread.warning && <p class="status">Local AI fallback: {props.thread.warning}</p>}
    </section>
  );
}
