import { z } from "zod";

export const storySchema = z.object({
  id: z.string(),
  headline: z.string(),
  sourceUrl: z.string().url(),
  sourceName: z.string(),
  author: z.string().nullable(),
  publishedAt: z.string(),
  summary: z.string(),
  content: z.string(),
  tags: z.array(z.string()),
  facts: z.array(z.string()).default([]),
  factCheckNotes: z.array(z.string()).default([]),
  flaggedForReview: z.boolean().default(false),
  ingestSource: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export type Story = z.infer<typeof storySchema>;

export type CandidateStory = Omit<
  Story,
  "id" | "createdAt" | "updatedAt" | "facts" | "factCheckNotes" | "flaggedForReview"
> & {
  facts?: string[];
  factCheckNotes?: string[];
  flaggedForReview?: boolean;
};

export type StoryWithMeta = Story & {
  deduped?: boolean;
  dedupeReason?: string;
};

export const pipelineRunSchema = z.object({
  id: z.string(),
  startedAt: z.string(),
  finishedAt: z.string().nullable(),
  status: z.enum(["pending", "running", "completed", "failed"]),
  totals: z.object({
    fetched: z.number(),
    processed: z.number(),
    persisted: z.number(),
    skipped: z.number(),
    flagged: z.number(),
  }),
  errors: z.array(z.string()),
});

export type PipelineRun = z.infer<typeof pipelineRunSchema>;
