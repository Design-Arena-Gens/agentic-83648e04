# Agentic News Intelligence Pipeline

Full-stack Next.js application that ingests breaking news from multiple channels, performs automated journalistic processing, and surfaces ready-to-publish copy alongside fact-check signals and review flags.

## Quickstart

```bash
cd app
npm install
npm run dev
```

Visit `http://localhost:3000` for the control room dashboard.

## Environment Configuration

Create an `.env.local` file in the `app` directory with the credentials for external systems:

```bash
SUPABASE_URL="https://<project>.supabase.co"
SUPABASE_SERVICE_ROLE_KEY="<service-role>"
OPENAI_API_KEY="sk-..."
SERPAPI_KEY="..."
PERPLEXITY_API_KEY="..."
TWITTER_BEARER_TOKEN="..."
INGESTION_RSS_URLS="https://news.google.com/rss?hl=en-US&gl=US&ceid=US:en,https://news.google.com/rss/search?q=technology"
INGESTION_TWITTER_QUERIES="breaking news,tech news"
```

- RSS feeds and Twitter queries default to curated values when omitted.
- At least one of `SERPAPI_KEY` or `PERPLEXITY_API_KEY` is required for fact-checking.
- `OPENAI_API_KEY` powers the writing engine; without it the system falls back to a deterministic templated draft.

### Supabase Schema

Provision a `stories` table with the following structure (SQL):

```sql
create table if not exists stories (
  id text primary key,
  headline text not null,
  sourceUrl text not null unique,
  sourceName text not null,
  author text,
  publishedAt timestamptz not null,
  summary text not null,
  content text not null,
  tags text[] default '{}',
  facts text[] default '{}',
  factCheckNotes text[] default '{}',
  flaggedForReview boolean default false,
  ingestSource text not null,
  createdAt timestamptz not null default now(),
  updatedAt timestamptz not null default now()
);
```

Grant the service role permission to read/write this table.

## Architecture

- **Ingestion (Eyes)** – RSS, webhook, and social feeds normalized into candidate stories with full-text extraction via Mozilla Readability.
- **Deduplication** – Supabase-backed URL lookup plus headline similarity scoring (≥90% threshold) to prevent duplicate coverage.
- **Cognitive Processing (Brain)** – Fact-check loop querying SerpApi/Perplexity, contradiction detection, and OpenAI-driven inverted pyramid copy generation.
- **Monitoring UI** – Vercel-ready Next.js dashboard with pipeline controls, aggregate stats, and review indicators.

## API Surface

- `POST /api/pipeline/ingest` – Pull fresh stories from configured sources and process them end-to-end.
- `POST /api/webhooks/story` – Push a custom story payload (e.g., via n8n) through the same dedupe/fact-check/write pipeline.
- `GET /api/stories` – Fetch the latest processed stories for visualization or downstream automation.

## Deployment

```bash
cd app
npm run build
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-83648e04
```

After deployment, verify with:

```bash
curl https://agentic-83648e04.vercel.app
```

The project is optimized for Vercel’s serverless environment and runs entirely on managed services plus API integrations.
