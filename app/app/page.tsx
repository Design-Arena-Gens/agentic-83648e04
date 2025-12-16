import { getStories } from "@/lib/supabase";
import { DashboardClient } from "@/components/DashboardClient";
import { StatsOverview } from "@/components/StatsOverview";

export default async function Home() {
  const stories = await getStories(50);

  return (
    <div className="min-h-screen bg-zinc-50 pb-16">
      <header className="border-b border-zinc-200 bg-white">
        <div className="mx-auto flex max-w-5xl flex-col gap-6 px-6 py-10">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">Agent Control Room</p>
            <h1 className="mt-2 text-4xl font-semibold text-zinc-900">News Intelligence Pipeline</h1>
          </div>
          <p className="max-w-3xl text-sm text-zinc-600">
            Real-time multi-source ingestion, cognitive processing, and editorial oversight for high-integrity news
            production. Configure credentials via environment variables to connect live data sources and tools.
          </p>
        </div>
      </header>
      <main className="mx-auto mt-10 flex max-w-5xl flex-col gap-10 px-6">
        <StatsOverview stories={stories} />
        <DashboardClient initialStories={stories} />
      </main>
    </div>
  );
}
