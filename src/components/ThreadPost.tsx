import { For } from "solid-js";
import type { ThreadItem } from "../generation/types";

export default function ThreadPost(props: { item: ThreadItem }) {
  return (
    <article class={`post ${props.item.role === "comment" ? "post--comment" : "post--op"}`} id={props.item.id}>
      <div class="post__meta">
        <span class="post__name">{props.item.speakerLabel}</span>{" "}
        <span>{props.item.timestamp}</span>{" "}
        <span class="post__number">No.{props.item.postNumber}</span>
      </div>
      <p class="post__body">
        <For each={props.item.body.split("\n")}>{(line, index) => (
          <><span class={line.startsWith(">") ? "quote" : undefined}>{line}</span>{index() < props.item.body.split("\n").length - 1 && "\n"}</>
        )}</For>
      </p>
    </article>
  );
}
