import { NextResponse } from "next/server";
import { processCandidateStory } from "@/lib/processor";
import type { CandidateStory } from "@/types/story";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as Partial<CandidateStory>;
    if (!payload.sourceUrl || !payload.headline || !payload.content) {
      return NextResponse.json(
        { error: "sourceUrl, headline, and content are required" },
        { status: 400 },
      );
    }

    const result = await processCandidateStory({
      headline: payload.headline,
      sourceUrl: payload.sourceUrl,
      sourceName: payload.sourceName ?? "Webhook",
      author: payload.author ?? null,
      publishedAt: payload.publishedAt ?? new Date().toISOString(),
      summary: payload.summary ?? payload.content.slice(0, 240),
      content: payload.content,
      tags: payload.tags ?? [],
      facts: payload.facts ?? [],
      ingestSource: payload.ingestSource ?? "webhook",
      factCheckNotes: payload.factCheckNotes ?? [],
      flaggedForReview: payload.flaggedForReview ?? false,
    });

    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json({ error: (error as Error).message }, { status: 500 });
  }
}
