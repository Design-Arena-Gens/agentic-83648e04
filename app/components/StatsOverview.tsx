import type { Story } from "@/types/story";

type StatsOverviewProps = {
  stories: Story[];
};

const sumBySource = (stories: Story[]) => {
  const map = new Map<string, number>();
  for (const story of stories) {
    map.set(story.ingestSource, (map.get(story.ingestSource) ?? 0) + 1);
  }
  return Array.from(map.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4);
};

export const StatsOverview = ({ stories }: StatsOverviewProps) => {
  const flagged = stories.filter((story) => story.flaggedForReview).length;
  const uniqueSources = new Set(stories.map((story) => story.ingestSource));
  const topSources = sumBySource(stories);

  return (
    <section className="grid gap-4 md:grid-cols-3">
      <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
        <p className="text-sm text-zinc-500">Total stories</p>
        <p className="mt-2 text-3xl font-semibold">{stories.length}</p>
      </div>
      <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
        <p className="text-sm text-zinc-500">Flagged for review</p>
        <p className="mt-2 text-3xl font-semibold text-amber-600">{flagged}</p>
      </div>
      <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
        <p className="text-sm text-zinc-500">Active ingest sources</p>
        <p className="mt-2 text-3xl font-semibold">{uniqueSources.size}</p>
        <ul className="mt-3 space-y-1 text-xs text-zinc-500">
          {topSources.map(([source, count]) => (
            <li key={source} className="flex justify-between">
              <span>{source}</span>
              <span>{count}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
