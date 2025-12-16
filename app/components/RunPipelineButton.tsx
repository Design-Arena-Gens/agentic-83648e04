"use client";

import { useState } from "react";

type RunPipelineButtonProps = {
  onComplete?: () => void;
};

export const RunPipelineButton = ({ onComplete }: RunPipelineButtonProps) => {
  const [isRunning, setIsRunning] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const triggerPipeline = async () => {
    setIsRunning(true);
    setMessage(null);
    try {
      const response = await fetch("/api/pipeline/ingest", { method: "POST" });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error ?? "Pipeline failed");
      }
      const result = await response.json();
      setMessage(`Processed ${result.run.totals.processed} stories, skipped ${result.run.totals.skipped}.`);
      onComplete?.();
    } catch (error) {
      setMessage((error as Error).message);
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        onClick={triggerPipeline}
        disabled={isRunning}
        className="inline-flex items-center justify-center rounded-md bg-black px-4 py-2 text-sm font-semibold text-white hover:bg-black/90 disabled:bg-zinc-400"
      >
        {isRunning ? "Running pipeline..." : "Run ingestion pipeline"}
      </button>
      {message && <p className="text-sm text-zinc-500">{message}</p>}
    </div>
  );
};
