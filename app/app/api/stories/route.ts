import { NextResponse } from "next/server";
import { getStories, saveStory } from "@/lib/supabase";
import { storySchema } from "@/types/story";

export const dynamic = "force-dynamic";

export async function GET() {
  const stories = await getStories(100);
  return NextResponse.json(stories);
}

export async function POST(request: Request) {
  const payload = await request.json();
  const parseResult = storySchema.partial({ id: true, createdAt: true, updatedAt: true }).safeParse(payload);
  if (!parseResult.success) {
    return NextResponse.json({ error: "Invalid payload", details: parseResult.error.flatten() }, { status: 400 });
  }
  const candidate = parseResult.data;
  if (!candidate.sourceUrl) {
    return NextResponse.json({ error: "sourceUrl is required" }, { status: 400 });
  }
  const stored = await saveStory({
    headline: candidate.headline ?? "Untitled",
    sourceUrl: candidate.sourceUrl,
    sourceName: candidate.sourceName ?? "Manual",
    author: candidate.author ?? null,
    publishedAt: candidate.publishedAt ?? new Date().toISOString(),
    summary: candidate.summary ?? "",
    content: candidate.content ?? "",
    tags: candidate.tags ?? [],
    facts: candidate.facts ?? [],
    factCheckNotes: candidate.factCheckNotes ?? [],
    flaggedForReview: candidate.flaggedForReview ?? false,
    ingestSource: candidate.ingestSource ?? "manual",
  });
  return NextResponse.json(stored);
}
