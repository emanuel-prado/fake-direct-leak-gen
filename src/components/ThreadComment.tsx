import type { ThreadItem } from "../generation/types";
import ThreadPost from "./ThreadPost";

export default function ThreadComment(props: { item: ThreadItem }) {
  return <ThreadPost item={props.item} />;
}
