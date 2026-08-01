import type { ModelState } from "../ai/localAiProvider";

export default function ModelStatus(props: { state: ModelState }) {
  const text = () => {
    switch (props.state.phase) {
      case "checking": return "Checking WebGPU support…";
      case "loading": return `Loading local model… ${Math.round(props.state.progress * 100)}%`;
      case "rewriting": return "Adding local AI flavor…";
      case "ready": return "Local model ready.";
      case "unavailable": return `Classic fallback: ${props.state.message}`;
      case "error": return `Classic fallback: ${props.state.message}`;
      default: return "";
    }
  };
  return <div class="model-status" role="status">{text()}</div>;
}
