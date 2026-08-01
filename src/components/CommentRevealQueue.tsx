import { createEffect, createSignal, For, onCleanup, Show } from "solid-js";
import type { ThreadItem } from "../generation/types";
import ThreadComment from "./ThreadComment";
import ThreadPost from "./ThreadPost";
import { nextVisibleCount } from "../generation/revealQueue";

type Props = { items: readonly ThreadItem[] };

export default function CommentRevealQueue(props: Props) {
  const [visibleCount, setVisibleCount] = createSignal(1);
  let timer: number | undefined;

  const clearTimer = () => {
    if (timer !== undefined) window.clearInterval(timer);
    timer = undefined;
  };

  createEffect(() => {
    const items = props.items;
    clearTimer();
    setVisibleCount(Math.min(1, items.length));
    if (items.length <= 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisibleCount(items.length);
      return;
    }
    timer = window.setInterval(() => {
      setVisibleCount((count) => {
        const next = nextVisibleCount(count, items.length);
        if (next === items.length) clearTimer();
        return next;
      });
    }, 650);
  });

  onCleanup(clearTimer);

  return (
    <>
      <Show when={props.items[0]}>{(item) => <ThreadPost item={item()} />}</Show>
      <For each={props.items.slice(1, visibleCount())}>{(item) => <ThreadComment item={item} />}</For>
      <Show when={visibleCount() < props.items.length}>
        <div style={{ padding: "0 12px 12px" }}>
          <button class="secondary" type="button" onClick={() => { clearTimer(); setVisibleCount(props.items.length); }}>Show all replies</button>
          <span class="status" style={{ "margin-left": "8px" }}>{visibleCount() - 1}/{props.items.length - 1} replies</span>
        </div>
      </Show>
    </>
  );
}
