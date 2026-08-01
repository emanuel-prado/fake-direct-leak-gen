import { CreateWebWorkerMLCEngine, type MLCEngineInterface } from "@mlc-ai/web-llm";
import { DEFAULT_MODEL } from "./models";

let enginePromise: Promise<MLCEngineInterface> | undefined;

export const getEngine = (onProgress: (progress: number) => void): Promise<MLCEngineInterface> => {
  if (!enginePromise) {
    const worker = new Worker(new URL("./worker.ts", import.meta.url), { type: "module" });
    enginePromise = CreateWebWorkerMLCEngine(worker, DEFAULT_MODEL, {
      initProgressCallback: (report) => onProgress(report.progress),
    });
  }
  return enginePromise;
};
