import { createSignal, onCleanup, Show } from "solid-js";
import FranchisePicker from "../components/FranchisePicker";
import GenerationModeSelector from "../components/GenerationModeSelector";
import GeneratorShell from "../components/GeneratorShell";
import LocalAiDisclaimer from "../components/LocalAiDisclaimer";
import SeedControls from "../components/SeedControls";
import ThreadOutput from "../components/ThreadOutput";
import type { FranchiseId } from "../content/franchises";
import { rewriteWithLocalAi, type ModelState } from "../ai/localAiProvider";
import { generateThread } from "../generation/generateThread";
import { createShareUrl, parseShareState } from "../generation/shareState";
import { createRandomSeed, normalizeSeed } from "../generation/seed";
import type {
  ChaosLevel, GeneratedThread, GenerationMode, GenerationOptions, NoiseLevel, Plausibility, SeedMode,
} from "../generation/types";

const shared = parseShareState(window.location.search);

export default function App() {
  const [selected, setSelected] = createSignal<FranchiseId[]>(shared?.options.selectedFranchises ?? []);
  const [generationMode, setGenerationMode] = createSignal<GenerationMode>("classic");
  const [seedMode, setSeedMode] = createSignal<SeedMode>(shared ? "deterministic" : "random");
  const [seed, setSeed] = createSignal(shared?.seed ?? "direct-001");
  const [plausibility, setPlausibility] = createSignal<Plausibility>(shared?.options.plausibility ?? "balanced");
  const [chaos, setChaos] = createSignal<ChaosLevel>(shared?.options.chaos ?? "medium");
  const [commentCount, setCommentCount] = createSignal(shared?.options.commentCount ?? 6);
  const [noise, setNoise] = createSignal<NoiseLevel>(shared?.options.noise ?? "light");
  const [thread, setThread] = createSignal<GeneratedThread>();
  const [threadOptions, setThreadOptions] = createSignal<GenerationOptions>();
  const [modelState, setModelState] = createSignal<ModelState>({ phase: "idle", progress: 0, message: "" });
  const [generating, setGenerating] = createSignal(false);
  let aiRequest: AbortController | undefined;

  const options = (): GenerationOptions => ({
    selectedFranchises: selected(), plausibility: plausibility(), chaos: chaos(), commentCount: commentCount(), noise: noise(),
  });

  const toggleFranchise = (id: FranchiseId) => {
    setSelected((current) => current.includes(id) ? current.filter((entry) => entry !== id) : [...current, id]);
  };

  const generate = async () => {
    if (selected().length === 0) return;
    aiRequest?.abort();
    const controller = new AbortController();
    aiRequest = controller;
    setGenerating(false);
    const resolvedSeed = seedMode() === "random" ? createRandomSeed() : normalizeSeed(seed());
    const resolvedOptions = options();
    setSeed(resolvedSeed);
    setThreadOptions(resolvedOptions);
    const classic = generateThread(resolvedSeed, resolvedOptions);
    setThread(classic);
    setModelState({ phase: "idle", progress: 0, message: "" });
    window.history.replaceState(null, "", createShareUrl({ seed: resolvedSeed, options: resolvedOptions }));
    if (generationMode() !== "local-ai") return;

    setGenerating(true);
    const rewritten = await rewriteWithLocalAi(classic, setModelState, controller.signal);
    if (!controller.signal.aborted && aiRequest === controller) {
      setThread(rewritten);
      setGenerating(false);
    }
  };

  if (shared) void generate();
  onCleanup(() => aiRequest?.abort());

  return (
    <GeneratorShell>
      <div class="workspace">
        <form class="controls" onSubmit={(event) => { event.preventDefault(); void generate(); }}>
          <FranchisePicker selected={selected()} onToggle={toggleFranchise} />
          <GenerationModeSelector value={generationMode()} onChange={setGenerationMode} />
          <Show when={generationMode() === "local-ai"}><LocalAiDisclaimer state={modelState()} /></Show>
          <SeedControls mode={seedMode()} seed={seed()} onModeChange={setSeedMode} onSeedChange={setSeed} />

          <div class="two-column">
            <label class="field"><span class="field__label">Plausibility</span>
              <select class="select" value={plausibility()} onInput={(event) => setPlausibility(event.currentTarget.value as Plausibility)}>
                <option value="credible">Credible-ish</option><option value="balanced">Balanced</option><option value="wishful">Wishful</option>
              </select>
            </label>
            <label class="field"><span class="field__label">Chaos</span>
              <select class="select" value={chaos()} onInput={(event) => setChaos(event.currentTarget.value as ChaosLevel)}>
                <option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option>
              </select>
            </label>
          </div>
          <div class="two-column">
            <label class="field"><span class="field__label">Comments: {commentCount()}</span>
              <input class="range" type="range" min="4" max="12" step="1" value={commentCount()} onInput={(event) => setCommentCount(event.currentTarget.valueAsNumber)} />
            </label>
            <label class="field"><span class="field__label">Typo / noise</span>
              <select class="select" value={noise()} onInput={(event) => setNoise(event.currentTarget.value as NoiseLevel)}>
                <option value="clean">Clean</option><option value="light">Light</option><option value="messy">Messy</option>
              </select>
            </label>
          </div>
          <button class="primary" type="submit" disabled={selected().length === 0 || generating()}>
            {generating() ? "Local AI working…" : thread() ? "Generate another" : "Generate thread"}
          </button>
          <Show when={selected().length === 0}><p class="field__help">Select at least one favorite to start.</p></Show>
        </form>

        <div class="output-area">
          <Show when={thread() && threadOptions()} fallback={<div class="empty"><div><span class="empty__icon">▤</span>Your fake rumor thread will unfold here.</div></div>}>
            <ThreadOutput thread={thread()!} options={threadOptions()!} />
          </Show>
        </div>
      </div>
    </GeneratorShell>
  );
}
