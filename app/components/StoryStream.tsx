"use client";

import { useEffect } from "react";
import useSWR from "swr";
import type { Story } from "@/types/story";

const fetcher = async (url: string) => {
  const response = await fetch(url);
  if (!response.ok) throw new Error("Failed to load stories");
  return (await response.json()) as Story[];
};

const formatDate = (value: string) =>
  new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value));

type StoryStreamProps = {
  initialStories: Story[];
  refreshTrigger?: number;
};

export const StoryStream = ({ initialStories, refreshTrigger }: StoryStreamProps) => {
  const { data, isLoading, error, mutate } = useSWR("/api/stories", fetcher, {
    fallbackData: initialStories,
  });

  useEffect(() => {
    if (refreshTrigger === undefined) return;
    void mutate();
  }, [refreshTrigger, mutate]);

  return (
    <div className="rounded-xl border border-zinc-200 bg-white shadow-sm">
      <div className="border-b border-zinc-200 px-6 py-4">
        <h2 className="text-lg font-semibold">Processed Stories</h2>
        <p className="text-sm text-zinc-500">Latest output from ingestion and cognitive pipeline.</p>
      </div>
      <div className="max-h-[480px] overflow-y-auto">
        {isLoading && <p className="p-6 text-sm text-zinc-500">Loading stories...</p>}
        {error && <p className="p-6 text-sm text-red-500">{(error as Error).message}</p>}
        {!isLoading && data && data.length === 0 && (
          <p className="p-6 text-sm text-zinc-500">No stories ingested yet. Run the pipeline to get started.</p>
        )}
        <ul className="divide-y divide-zinc-200">
          {data?.map((story) => (
            <li key={story.id} className="px-6 py-4">
              <div className="flex items-start justify-between">
                <div>
                  <a
                    href={story.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base font-semibold text-zinc-900 hover:underline"
                  >
                    {story.headline}
                  </a>
                  <p className="text-sm text-zinc-500">
                    {story.sourceName} · {formatDate(story.publishedAt)}
                  </p>
                </div>
                {story.flaggedForReview ? (
                  <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-600">
                    Needs Review
                  </span>
                ) : (
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-600">
                    Verified
                  </span>
                )}
              </div>
              <p className="mt-3 text-sm text-zinc-700">{story.summary}</p>
              <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-zinc-500">
                <span>Tags: {story.tags.join(", ") || "none"}</span>
                {story.factCheckNotes.length > 0 && (
                  <span className="rounded-full bg-zinc-100 px-2 py-1 text-zinc-600">
                    Fact Check: {story.factCheckNotes[0]}
                  </span>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
