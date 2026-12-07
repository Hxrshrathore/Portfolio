import { config } from 'dotenv';
config({ path: '.env.local' });

import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import { eq } from 'drizzle-orm';
import { projects } from '../lib/db/schema';

async function main() {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL missing in .env.local');
  }

  const sql = neon(process.env.DATABASE_URL);
  const db = drizzle(sql);

  const updated = await db
    .update(projects)
    .set({
      slug: 'kaizen-ai',
      title: 'Kaizen AI',
      subtitle: 'Hybrid Academic Intelligence, Combinatorial Exam Synthesis & Biometric Burnout Co-Pilot (formerly Nexus)',
      description:
        'Four-tier privacy-preserving AI platform combining client-side pdfjs-dist grade parsing (DPDP 2023), a hybrid local Q4_K_M Llama-3.2-3B FastAPI router (8.4 tok/s) + NVIDIA Nemotron-30B / Gemini cascade, Knapsack exam synthesis (82.03% mean Jaccard PYQ match, 6/6 pass), and <250ms biometric burnout scoring.',
      longDescription: [
        'Engineering students juggle fragmented SAP grade portals, inconsistent Previous Year Question (PYQ) archives, strict 75% institutional attendance cutoffs, and severe sleep debt. Uploading raw institutional grade PDFs to third-party cloud LLM wrappers also introduces privacy and compliance exposure under India’s Digital Personal Data Protection (DPDP) Act 2023.',
        'Kaizen AI (originally built as Nexus during Minor Project I and re-engineered into a production four-tier hybrid platform) solves both problems without forcing students onto expensive cloud inference. Tier 1 runs pdfjs-dist locally in the browser (lib/pdfParser.ts) to parse credits, SGPA, and subject grades strictly client-side with zero raw PDF uploads.',
        'Tier 2 & Tier 3 enforce @kiit.ac.in Google OAuth 2.0, HS256 JWT signed cookies, 6-role RBAC, and Upstash Redis sliding-window rate limits (10 req/min) backed by 15 Prisma relational models on Neon Serverless PostgreSQL and 1536-dim Upstash Vector stores. Apple HealthKit and Google Fit telemetry feed a deterministic burnout risk engine (lib/burnout-engine.ts) evaluating circadian deprivation against a 7.75h sleep baseline in under 250ms.',
        'Tier 4 orchestrates a heterogeneous Model Router (lib/model-router.ts) cascading a lazy-loaded 4-bit Q4_K_M Llama-3.2-3B GGUF FastAPI server (8.4 tok/s, 1800s auto-unload) with cloud nvidia/nemotron-3-nano-omni-30b-a3b-reasoning (8,192 tokens) and Gemini Flash-Lite. Unconstrained LLM exam prompting is replaced with a Knapsack combinatorial optimizer and lexical Jaccard verifier achieving 6/6 full-paper passes and 82.03% mean provenance across six core CSE/ECE courses.'
      ].join('\n\n'),
      image: '/projects/kaizen/screen_hero.png',
      heroImage: '/projects/kaizen/screen_dark_mode.png',
      tags: [
        'Next.js 16',
        'Applied AI',
        'Hybrid SLM',
        'Knapsack Optimizer',
        'FastAPI',
        'Prisma / Neon',
        'Upstash Redis',
        'Biometric Telemetry'
      ],
      domain: 'AI / ML & FULL-STACK SYSTEMS',
      status: 'ACTIVE',
      date: '2025 - 2026',
      category: 'Applied AI & Systems Platform',
      featured: true,
      demoUrl: 'https://kaizen-topaz-six.vercel.app/',
      githubUrl: 'https://github.com/Hxrshrathore/Kaizen',
      technologies: [
        'Next.js 16.3.3',
        'React 19.2.8',
        'TypeScript 5',
        'FastAPI (Python)',
        'Llama-3.2-3B Q4_K_M',
        'NVIDIA Nemotron-30B',
        'Gemini Flash-Lite',
        'Prisma 6.12 + Neon',
        'Upstash Redis & Vector',
        'pdfjs-dist (Client)',
        '@assistant-ui/react',
        'Tailwind CSS v4'
      ],
      challenges: [
        'Privacy & DPDP Act 2023 Risk: Students rejected uploading official institutional SAP grade PDFs to unverified cloud storage.',
        'Rubric Hallucination in LLMs: Standard zero-shot LLM prompting repeatedly broke mandatory 50-mark End-Sem (8 Qs / 4 sections + Q1 5x2m) and CO1–CO5 / Bloom L1–L6 constraints.',
        'Inference Tail Latency & Memory Bloat: Cloud Nemotron-30B hung past 10s under load, while eager FastAPI loading of 3B GGUF weights blocked cold boot and leaked RAM.',
        'Streaming UI & OAuth Prod Regressions: WebGL MorphOrb canvas flickered per SSE token, chain-of-thought overlays clipped on mobile, and NextAuth hardcoded localhost origins in production.'
      ],
      solutions: [
        'Zero-Upload Client Edge Parsing: Built lib/pdfParser.ts with pdfjs-dist so transcript extraction happens 100% inside browser memory before sanitized summaries hit Neon DB.',
        'Knapsack Combinatorial Engine + Jaccard Verifier: Replaced brittle prompting with lib/exam-combinatorial-engine.ts and lib/paper-verification-engine.ts (75.1%–88.0% PYQ provenance, 6/6 pass).',
        'Resilient Model Router Waterfall: Added 10s AbortSignal timeouts failing over to Gemini Flash-Lite / local FastAPI SLM with lazy weight loading and IDLE_TIMEOUT_SECONDS=1800 (commits 415cec8b, 49b8190f).',
        'Persistent MorphOrb Lifecycle & Dynamic OAuth: Moved streaming UI onto @assistant-ui/react ref canvases, fixed dynamic request origin resolution (956a3697), and migrated Prisma onto @prisma/adapter-neon.'
      ],
      results: [
        '6/6 Full-Paper Constraint Pass Rate across Data Structures, CN, OS, Digital Electronics, Software Engineering, and Microprocessors (evaluation_results.json).',
        '82.03% Mean Lexical Jaccard Provenance (range 75.1%–88.0%) validated against real historical PYQ corpora via 4-stage OCR + HITL (J/K/A/R) triage.',
        '8.4 tokens/sec Sustained Local SLM Throughput (184.2s cumulative across all six 50-mark syntheses) on Q4_K_M quantized Llama-3.2-3B.',
        '<250ms Deterministic Biometric Burnout Risk Scoring integrating Apple HealthKit & Google Fit sleep/HRV/RHR streams with 75% attendance margin tracking.'
      ],
      process: [
        {
          title: 'Zero-Upload Client Edge & Protocol Onboarding',
          description:
            'Browser-local pdfjs-dist parses raw SAP transcripts into credits, SGPA, and backlog candidates without transmitting raw PDF files to the server (Ingest -> Analyze -> Execute).',
          contentType: '/projects/kaizen/screen_protocol.png'
        },
        {
          title: 'Four-Tier Hybrid System & 15-Model Data Plane',
          description:
            'Next.js 16 enforces @kiit.ac.in OAuth, HS256 JWTs, and Upstash Redis rate limiting (10 req/min) in front of Neon Serverless PostgreSQL and Upstash Vector.',
          contentType: '/projects/kaizen/report_image1.png'
        },
        {
          title: '4-Stage OCR + HITL Pipeline & Knapsack Exam Engine',
          description:
            'Scanned question papers undergo multi-crop Redis staging and single-keystroke J/K/A/R triage before Knapsack IP selects mark-valid papers verified via lexical Jaccard matching.',
          contentType: '/projects/kaizen/report_image3.png'
        },
        {
          title: 'Connected Intelligence & Biometric Burnout Co-Pilot',
          description:
            'Unified pipeline connecting HealthKit circadian telemetry (<250ms burnout score), Google Classroom deadlines, and the Heterogeneous Model Router with graceful cloud/local failover.',
          contentType: '/projects/kaizen/screen_connected_intelligence.png'
        }
      ],
      metrics: [
        {
          label: 'Jaccard PYQ Provenance Match (%)',
          value: 82.03,
          unit: '% Mean (6/6 Pass)',
          type: 'bar',
          data: [
            { name: 'DS', value: 84.2 },
            { name: 'CN', value: 81.5 },
            { name: 'OS', value: 88.0 },
            { name: 'DE', value: 79.4 },
            { name: 'SE', value: 84.0 },
            { name: 'MP', value: 75.1 }
          ]
        },
        {
          label: 'Local Q4_K_M SLM Synthesis Latency',
          value: 30.7,
          unit: 's Avg (8.4 tok/s)',
          type: 'bar',
          data: [
            { name: 'DS', value: 28.0 },
            { name: 'CN', value: 27.4 },
            { name: 'OS', value: 29.4 },
            { name: 'DE', value: 27.5 },
            { name: 'SE', value: 45.3 },
            { name: 'MP', value: 26.5 }
          ]
        }
      ],
      updatedAt: new Date()
    })
    .where(eq(projects.id, 'p-21-nexus-ai'))
    .returning({
      id: projects.id,
      slug: projects.slug,
      title: projects.title,
      status: projects.status,
      featured: projects.featured,
      demoUrl: projects.demoUrl,
      githubUrl: projects.githubUrl
    });

  console.log('Updated Neon record:', JSON.stringify(updated, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
