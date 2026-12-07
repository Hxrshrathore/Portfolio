import type { Project } from "./projects-data"

export interface CaseStudyEngineeringDetails {
  slug: string
  headline: string
  role: string
  clientOrOrg: string
  timeline: string
  category: "Client Engagement" | "University Platform" | "Applied AI" | "Data Pipeline"
  architectureSummary: string
  coreProblem: string
  systemDesign: string[]
  technicalDecisions: {
    decision: string
    rationale: string
    tradeOff: string
  }[]
  debuggingChallenge: string
  securityAndReliability: string
  fdeRelevance: string
  verifiedDeliverables: string[]
  liveLink?: string
  githubUrl?: string
  videoDemo?: {
    src: string
    poster?: string
    caption: string
  }
  diagrams?: {
    src: string
    title: string
    subtitle: string
    caption: string
  }[]
  screenshots?: {
    src: string
    title: string
    caption: string
  }[]
  benchmarks?: {
    subject: string
    topic: string
    marks: number
    latencySec: number
    pyqMatchPct: number
    status: string
  }[]
  userIssuesResolved?: {
    issue: string
    rootCause: string
    resolution: string
    evidence: string
  }[]
}

export const FEATURED_CASE_STUDIES: Record<string, CaseStudyEngineeringDetails> = {
  "nutgram": {
    slug: "nutgram",
    headline: "Commercial Client Management & Operations Portal",
    role: "Full-Stack Engineer (Design + Implementation)",
    clientOrOrg: "Nutgram (Freelance Client)",
    timeline: "April 2026 - Present",
    category: "Client Engagement",
    architectureSummary: "Next.js App Router application with PostgreSQL data persistence, authenticated administrative workflow, and role-based client dashboard for operational asset tracking.",
    coreProblem: "The client needed a consolidated platform to eliminate scattered email threads and manual document exchanges by providing client teams with a unified interface for project deliverables, status reporting, and review cycles.",
    systemDesign: [
      "Client UI Layer: Next.js with React 19, Tailwind CSS, and Framer Motion micro-interactions.",
      "API & Server Actions: Validated server mutations using Zod schemas and timing-safe session validation.",
      "Persistence Layer: Relational data model with indexed lookup by client organization and project ID.",
      "Storage & Delivery: Asset pipeline for client deliverables with signed URL generation."
    ],
    technicalDecisions: [
      {
        decision: "Server Actions instead of separate REST microservices",
        rationale: "Reduced network round-trips and shared type safety directly between client form inputs and server validation logic.",
        tradeOff: "Tightly coupled to Next.js runtime; mitigated by extracting business logic into standalone service helpers."
      },
      {
        decision: "Relational data schema with strict foreign keys",
        rationale: "Prevents orphaned client assets and guarantees atomic updates during deliverable revisions.",
        tradeOff: "Requires deliberate schema migrations during development iterations."
      }
    ],
    debuggingChallenge: "Resolved a session token hydration race condition where client components rendered inconsistent authorization states before cookie headers were processed on cold starts.",
    securityAndReliability: "Enforces strict server-side cookie verification on all `/admin` and client portal mutations. Fails closed with zero secret fallbacks.",
    fdeRelevance: "Demonstrates end-to-end forward-deployed execution: translating vague client operational pain points into an active, secure full-stack software system.",
    verifiedDeliverables: [
      "Role-Based Client Portal Dashboard",
      "Administrative Workflow & Review Pipeline",
      "Automated Status Notifications",
      "Secure Asset Delivery Pipeline"
    ],
    liveLink: "https://nutgram.vercel.app"
  },
  "kiitfest": {
    slug: "kiitfest",
    headline: "High-Traffic University Festival Digital Gateway",
    role: "Lead Frontend Engineer",
    clientOrOrg: "KIIT Student Activity Center",
    timeline: "Feb 2026 - Mar 2026",
    category: "University Platform",
    architectureSummary: "High-performance event platform engineered for high-concurrency event schedules, dynamic category filtering, and mobile-first student attendee access.",
    coreProblem: "Annual university festival required an interactive digital hub capable of handling sudden traffic spikes from thousands of student participants accessing real-time venue schedules, event rules, and registration portals across mobile networks.",
    systemDesign: [
      "Edge-Cached Pages: Static page pre-rendering with Next.js SSG for core schedule views to absorb traffic surges.",
      "Interaction Engine: Hardware-accelerated GSAP timelines and virtualized schedule feeds to maintain 60fps on mid-tier mobile devices.",
      "Resilient Fallbacks: Offline-tolerant caching and zero-dependency critical path rendering."
    ],
    technicalDecisions: [
      {
        decision: "Static Site Generation (SSG) with client-side interactive search",
        rationale: "Eliminated server load during peak announcement hours by pre-rendering all event rules and timetable trees.",
        tradeOff: "Schedule updates require incremental static revalidation rather than instant database streaming."
      },
      {
        decision: "Asset budgeting and lazy-loaded WebGL canvas",
        rationale: "Guaranteed initial meaningful paint under 1.2s on campus cellular connections.",
        tradeOff: "Visual flair renders progressively after critical event details are already interactive."
      }
    ],
    debuggingChallenge: "Diagnosed and eliminated layout thrashing on low-memory mobile browsers caused by simultaneous CSS transforms and unoptimized DOM repaints during multi-track schedule filtering.",
    securityAndReliability: "Static pre-generation guarantees 100% uptime even if upstream student databases experience high latency.",
    fdeRelevance: "Highlights user-centered performance engineering under fixed institutional deadlines with hard concurrency requirements.",
    verifiedDeliverables: [
      "Multi-Track Event Schedule Matrix",
      "Interactive Category Filter System",
      "Mobile-Optimized Registration Gateway",
      "High-Impact Motion & Visual Showcase"
    ],
    liveLink: "https://kiitfest-preview.vercel.app/"
  },
  "kaizen-ai": {
    slug: "kaizen-ai",
    headline: "Hybrid Academic Intelligence, Combinatorial Exam Synthesis & Biometric Burnout Co-Pilot",
    role: "Lead Full-Stack & Applied AI Systems Architect",
    clientOrOrg: "Kaizen AI (formerly Nexus) · KIIT School of Electronics Engineering",
    timeline: "2025 - 2026",
    category: "Applied AI",
    architectureSummary: "Four-tier privacy-preserving academic platform combining browser-local pdfjs-dist grade parsing, Next.js 16 + Prisma 6 + Neon PostgreSQL (15 relational models), Upstash Redis + Vector (10 req/min rate limiter & recrop staging), and a Heterogeneous Model Router cascading local 4-bit Q4_K_M Llama-3.2-3B GGUF (8.4 tok/s on FastAPI) with cloud NVIDIA Nemotron-30B Reasoning and Gemini Flash-Lite.",
    coreProblem: "Undergraduate students lacked unified tooling that protects raw semester grade PDFs under DPDP Act 2023 while combining SGPA/CGPA forecasting, rubric-valid previous-year question (PYQ) synthesis, and objective physiological burnout prediction.",
    systemDesign: [
      "Tier 1 (Zero-Upload Client Edge): pdfjs-dist extracts credits, SGPA, and subject grades directly inside the browser (lib/pdfParser.ts) so raw academic transcripts never hit external storage.",
      "Tier 2 (Application & Auth Boundary): Next.js 16.3.3 App Router with React 19.2.8 enforces @kiit.ac.in Google OAuth 2.0, HS256 JWT cookies, 6-tier RBAC, and Upstash Redis sliding-window rate limiting (10 req/min).",
      "Tier 3 (Relational & Biometric Data Plane): 15-model Prisma 6.12.0 schema on Neon Serverless PostgreSQL + Upstash Vector (1536-dim embeddings) ingesting HealthKit/Google Fit telemetry in <250ms.",
      "Tier 4 (Heterogeneous Model Router & Knapsack Optimizer): lib/model-router.ts routes lightweight queries to a local FastAPI Llama-3.2-3B (Q4_K_M, IDLE_TIMEOUT=1800s) and escalates exam synthesis to nvidia/nemotron-3-nano-omni-30b-a3b-reasoning (8,192 max tokens) with Gemini Flash-Lite and OpenRouter fallbacks, validated by Knapsack IP optimization and lexical Jaccard provenance matching."
    ],
    technicalDecisions: [
      {
        decision: "Knapsack Integer-Programming Optimizer + Jaccard Verifier over raw LLM paper prompting",
        rationale: "Unconstrained LLMs frequently broke 50-mark End-Sem (8 Qs across 4 sections + compulsory 5x2m Q1) and 20-mark Mid-Sem rubrics or hallucinated out-of-syllabus questions. lib/exam-combinatorial-engine.ts + lib/paper-verification-engine.ts enforce Bloom L1-L6 & CO1-CO5 weights and verify 75.1%-88.0% PYQ provenance.",
        tradeOff: "Requires structured PYQ segmentation (4-stage OCR + HITL J/K/A/R review keyboard workflow) before a subject enters the autonomous synthesis pool."
      },
      {
        decision: "Hybrid Local Q4_K_M SLM (FastAPI) + 10s Cloud Escalation Cascade",
        rationale: "Cloud reasoning endpoints exhibited cold-start queue spikes during peak exam periods. Keeping Llama-3.2-3B lazy-loaded locally eliminates per-token cloud cost on routine study chats while 10s AbortSignal timeouts (commit 415cec8b) fail over heavy paper synthesis cleanly.",
        tradeOff: "Local 4-bit GGUF throughput averages 8.4 tok/s (26.5s-45.3s per full paper on CPU/edge hardware), mitigated by SSE streaming and background idle unload."
      },
      {
        decision: "100% Client-Side PDF Parsing (pdfjs-dist) with Pattern Recovery",
        rationale: "Complies strictly with India's Digital Personal Data Protection (DPDP) Act 2023 by ensuring raw institutional PDFs remain strictly on the student's device.",
        tradeOff: "DOM canvas/text-layer variance across older SAP portal exports required regex normalization for multi-line subject codes and credit weights."
      },
      {
        decision: "Deterministic Circadian & Biometric Burnout Scoring (<250ms) over Black-Box ML",
        rationale: "lib/burnout-engine.ts computes reproducible 0-100 burnout risk from sleepHours vs 7.75h baseline, consecutive deprivation (<6h), RHR (>74/80 bpm), HRV (<35/45 ms), deep sleep (<40m), and 75% attendance margin with instant explainability.",
        tradeOff: "Relies on explicit threshold calibration rather than online neural personalization across heterogeneous wearables."
      }
    ],
    debuggingChallenge: "During pre-exam user testing, five critical production failure modes surfaced: (1) local FastAPI startup blocked on 3B GGUF weights causing timeouts -> switched to on-demand lazy load + 1800s auto-unload (49b8190f); (2) NVIDIA NIM stalls hung SSE streams -> implemented 10s AbortSignal failover cascade (415cec8b); (3) WebGL MorphOrb re-mounted per streamed token and clipped reasoning overlays on mobile -> fixed ref lifecycle & flex viewport bounds (79f7e62a); (4) NextAuth origin mismatch + noise shader 402s in prod -> hardened dynamic OAuth origin resolution (956a3697); (5) Neon serverless pooling drops -> migrated Prisma onto @prisma/adapter-neon.",
    securityAndReliability: "@kiit.ac.in institutional domain verification on Google OAuth 2.0, HS256 JWT signed cookies, 6-role RBAC (Student -> Moderator -> Super Admin), Upstash Redis 10 req/min rate limiting, server-only AI provider credentials, and zero server persistence of raw grade PDFs.",
    fdeRelevance: "Demonstrates full lifecycle Forward Deployed Engineering: turning regulatory privacy constraints (DPDP 2023), university rubric invariants, wearable webhooks, and brittle third-party inference endpoints into a resilient, benchmarked product live in production.",
    verifiedDeliverables: [
      "4-Tier Hybrid Next.js 16 + FastAPI SLM Architecture",
      "Knapsack End-Sem/Mid-Sem Paper Generator & Jaccard PYQ Verifier (82.03% Mean Match)",
      "Zero-Upload Browser Grade Report Parser (pdfjs-dist)",
      "<250ms Circadian Burnout & 75% Attendance Guard Engine",
      "4-Stage OCR + HITL Review Pipeline (J/K/A/R Keyboard Triage)"
    ],
    liveLink: "https://kaizen-topaz-six.vercel.app/",
    githubUrl: "https://github.com/Hxrshrathore/Kaizen",
    videoDemo: {
      src: "/projects/kaizen/homepage-demo.mp4",
      poster: "/projects/kaizen/screen_hero.png",
      caption: "End-to-end Kaizen AI interactive walkthrough (86s capture): SGPA Target Simulator, System Modules, 4-Tier Connected Intelligence flow, and Dark Mode mobile preview."
    },
    diagrams: [
      {
        src: "/projects/kaizen/report_image1.png",
        title: "Four-Tier Hybrid System Architecture",
        subtitle: "TIER 1 EDGE -> TIER 2 APP -> TIER 3 NEON/REDIS -> TIER 4 SLM + CLOUD",
        caption: "Client browser executes zero-upload pdfjs-dist parsing before hitting the Next.js 16 RBAC/Redis boundary, 15-model Neon Postgres + Upstash Vector store, and heterogeneous local GGUF + Nemotron/Gemini router."
      },
      {
        src: "/projects/kaizen/report_image3.png",
        title: "4-Stage PYQ Ingestion & HITL Pipeline",
        subtitle: "OCR SEGMENTATION -> PYQ VECTOR STORE -> J/K/A/R TRIAGE -> KNAPSACK VERIFIER",
        caption: "Semi-automated verification flow pairing raw PYQ PDF cropping and Redis staging with single-keystroke human triage before combinatorial paper synthesis."
      },
      {
        src: "/projects/kaizen/report_image2.png",
        title: "Local SLM Latency vs. PYQ Similarity Benchmark",
        subtitle: "6-SUBJECT EVALUATION SUITE · 8.4 TOK/S MEAN · 82.03% MEAN JACCARD MATCH",
        caption: "Measured local Llama-3.2-3B Q4_K_M generation latency (26.5s-45.3s) alongside lexical Jaccard similarity against real historical exam corpora (75.1%-88.0%)."
      }
    ],
    screenshots: [
      {
        src: "/projects/kaizen/screen_mobile_simulator.png",
        title: "SGPA Target Simulator & Mobile Cockpit",
        caption: "Interactive mobile target ring projecting required semester credits, streak milestones, and grade leverage."
      },
      {
        src: "/projects/kaizen/screen_modules.png",
        title: "Six Deterministic & AI System Modules",
        caption: "SGPA Simulator, Optimization Engine, Neural Advisor, Focus Kaizen Pomodoro, Grade Ingestion, and Cognitive Sync."
      },
      {
        src: "/projects/kaizen/screen_connected_intelligence.png",
        title: "Connected Intelligence Live Pipeline",
        caption: "Real-time node topology linking Apple Health, Google Classroom, and SAP PDFs through Upstash Redis/Vector into the Model Router."
      },
      {
        src: "/projects/kaizen/screen_protocol.png",
        title: "The Protocol (Ingest -> Analyze -> Execute)",
        caption: "Three-stage student onboarding turning raw institutional PDFs into daily focus and recovery actions."
      },
      {
        src: "/projects/kaizen/screen_dark_mode.png",
        title: "Adaptive Dark Mode Interface",
        caption: "High-contrast dark surface built for late-night exam prep with reduced glare and consistent state synchronization."
      }
    ],
    benchmarks: [
      { subject: "Data Structures", topic: "Graph Traversal & Tree Balancing", marks: 50, latencySec: 28.0, pyqMatchPct: 84.2, status: "PASS (6/6)" },
      { subject: "Computer Networks", topic: "TCP Congestion Control & Subnetting", marks: 50, latencySec: 27.4, pyqMatchPct: 81.5, status: "PASS (6/6)" },
      { subject: "Operating Systems", topic: "Deadlocks, Paging & CPU Scheduling", marks: 50, latencySec: 29.4, pyqMatchPct: 88.0, status: "PASS (6/6)" },
      { subject: "Digital Electronics", topic: "K-Maps, Flip-Flops & Sequential Logic", marks: 50, latencySec: 27.5, pyqMatchPct: 79.4, status: "PASS (6/6)" },
      { subject: "Software Engineering", topic: "SDLC Agile Models & CO/PO Mapping", marks: 50, latencySec: 45.3, pyqMatchPct: 84.0, status: "PASS (6/6)" },
      { subject: "Microprocessors", topic: "8086 Architecture & Interrupt Servicing", marks: 50, latencySec: 26.5, pyqMatchPct: 75.1, status: "PASS (6/6)" }
    ],
    userIssuesResolved: [
      {
        issue: "Raw Transcript Privacy Leak Risk (DPDP Act 2023)",
        rootCause: "Students hesitated uploading official institutional SAP grade PDFs to third-party cloud servers.",
        resolution: "Moved full PDF extraction into the browser using pdfjs-dist (lib/pdfParser.ts) so raw files never leave local memory.",
        evidence: "lib/pdfParser.ts · Zero server PDF uploads"
      },
      {
        issue: "LLM Exam Papers Violated University Mark Schemas",
        rootCause: "Pure prompting drifted from mandatory 50-mark End-Sem (8 Qs / 4 sections + Q1 5x2m) and CO/Bloom distributions.",
        resolution: "Built deterministic Knapsack IP optimizer + lexical Jaccard verifier enforcing strict 70%-90% historical PYQ provenance.",
        evidence: "lib/exam-combinatorial-engine.ts · 82.03% mean match"
      },
      {
        issue: "NVIDIA NIM Cloud Stalls & Local GGUF Cold-Start Freeze",
        rootCause: "30B reasoning endpoint queued >10s under load while FastAPI blocked server startup pre-loading 3B weights.",
        resolution: "Added 10s AbortSignal waterfall fallback to Gemini Flash-Lite and switched FastAPI to lazy-load GGUF with 1800s auto-unload.",
        evidence: "commits 415cec8b & 49b8190f · 6/6 eval pass"
      },
      {
        issue: "MorphOrb WebGL Flicker & Reasoning Overlay Clipping on Mobile",
        rootCause: "Streaming chain-of-thought updates triggered canvas remounts and fixed-height modals clipped on small viewports.",
        resolution: "Refactored MorphOrb to a persistent ref-driven canvas via @assistant-ui/react with dynamic flex reasoning containers.",
        evidence: "commit 79f7e62a · UI telemetry"
      },
      {
        issue: "Production OAuth Origin Mismatch, Shader 402 & Recrop 404s",
        rootCause: "Hardcoded localhost callbacks broke Vercel OAuth; external shader CDN returned 402; OCR crop state desynced.",
        resolution: "Resolved dynamic OAuth request origins, removed failing external shader dependency, and staged crops via Upstash Redis.",
        evidence: "commits 956a3697 & 49b8190f"
      }
    ]
  },
  "rcoe-data-extraction": {
    slug: "rcoe-data-extraction",
    headline: "Automated Data Extraction & Transformation Pipeline",
    role: "Automation & Backend Engineer",
    clientOrOrg: "RCOE Rajasthan (Institutional Project)",
    timeline: "May 2023 - 2024",
    category: "Data Pipeline",
    architectureSummary: "Automated data processing pipeline extracting tabular records from SQL datastores, executing data cleaning rules, and compiling validated analytical Excel reports via Python and Flask.",
    coreProblem: "Administrative teams spent hours manually copying and consolidating disparate student and institutional records from legacy SQL tables into formatted reports, introducing human transcription errors and reporting delays.",
    systemDesign: [
      "Extraction Worker: Python script querying SQL database tables with parameterized filtering.",
      "Transformation Pipeline: pandas dataframe pipelines executing type normalization, deduplication, and anomaly detection.",
      "Report Generator: openpyxl engine compiling styled multi-sheet workbooks with conditional formatting and summary totals.",
      "API Dispatcher: Lightweight Flask endpoint triggering batch processing runs on demand."
    ],
    technicalDecisions: [
      {
        decision: "Python + pandas + openpyxl over manual spreadsheets or SQL views",
        rationale: "Automated repeatable data hygiene checks, null-coalescing, and deterministic cell formatting in code.",
        tradeOff: "Requires Python execution environment alongside the host database."
      },
      {
        decision: "Parameterized queries with read-only database credentials",
        rationale: "Eliminates risk of accidental database corruption during high-volume report generation.",
        tradeOff: "Requires maintaining separate read and write database connection pools."
      }
    ],
    debuggingChallenge: "Resolved memory exhaustion when processing tables with over 50,000 rows by switching from in-memory workbook construction to chunked stream writing.",
    securityAndReliability: "Read-only database isolation ensures the extraction pipeline cannot alter live production records.",
    fdeRelevance: "Core FDE competency: connecting legacy enterprise data sources to modern automated workflows that solve real operational friction.",
    verifiedDeliverables: [
      "Automated SQL-to-Excel Transformation Engine",
      "Data Cleansing & Deduplication Pipeline",
      "Flask Batch Execution Endpoint",
      "Formatted Analytical Report Templates"
    ]
  }
}

// Slugs that represent beginner coursework or inappropriate titles that must NOT appear in public views
export const UNLISTED_PROJECT_SLUGS = new Set([
  "baddie-ops", // Inappropriate prototype title
  "snakegame-py",
  "clock-ui",
  "pizza-boss",
  "live-battery-percentage",
  "number-gussing-game",
  "simple-linear-regression-with-python",
  "iris-flower-classification-ml-python",
  "python-number-system-convertor",
  "zip-file-extractor",
  "ip-changer",
  "mac-spoofer",
  "fish-feeder",
  "ciggs-buddy",
  "facial-regognition-system",
  "object-identification-python",
  "human-like-typeing-simulation",
  "internet-speed-test-app",
  "resume-io2pdf",
  "image-from-site-to-telegram-bot",
  "instagram-followers-following-excel"
])

// Slugs of the top featured case studies
export const FEATURED_SLUGS = ["nutgram", "kiitfest", "kaizen-ai", "rcoe-data-extraction"]

// Slugs of verified client & institutional production systems
export const PRODUCTION_PROJECT_SLUGS = new Set([
  "nutgram",
  "nutgram-client-portal",
  "kiitfest",
  "kritarth",
  "chimera",
  "hermes-racing",
  "viral-arc",
  "pandav-studio",
  "bikash-vidalya",
  "acsent-choacing-center",
  "indura-english-highschool",
  "sunshine-jr-sr-schoolcollege",
  "tedxkiit-university",
  "udghosh",
  "kiit-mun",
  "katulaiya-play-school",
  "ved-academy",
  "rcoe-data-extraction",
  "rcoe-flask-sql2excel",
  "rcoe",
  "rcoe-rajasthan",
  "kaizen-ai",
  "nexus-ai"
])

// Slugs of clearly designated prototypes and experimental lab systems
export const LAB_PROTOTYPE_SLUGS = new Set([
  "aerolux",
  "rathore-developers",
  "verinews",
  "viral-arc-mbti",
  "digital-viking",
  "precollege-1",
  "precollege-2",
  "shopping-gennie",
  "senjuti-trust",
  "multi-sortable-client-table-ui",
  "estate",
  "blunt-e-commerce"
])

/**
 * Filter out unlisted hobby/inappropriate projects while preserving all 59 records in database.
 */
export function isPublicProject(project: Project): boolean {
  return !UNLISTED_PROJECT_SLUGS.has(project.slug.toLowerCase())
}

/**
 * Get curated public projects, partitioned by category.
 */
export function getCuratedProjects(allProjects: Project[]) {
  const publicProjects = allProjects.filter(isPublicProject)

  const featured = FEATURED_SLUGS
    .map(slug => publicProjects.find(p => p.slug.toLowerCase() === slug.toLowerCase()))
    .filter((p): p is Project => Boolean(p))

  const clientAndInstitutional = publicProjects.filter(
    p => PRODUCTION_PROJECT_SLUGS.has(p.slug.toLowerCase()) && !FEATURED_SLUGS.includes(p.slug.toLowerCase())
  )

  const labPrototypes = publicProjects.filter(
    p => LAB_PROTOTYPE_SLUGS.has(p.slug.toLowerCase()) && !FEATURED_SLUGS.includes(p.slug.toLowerCase())
  )

  const others = publicProjects.filter(
    p => !FEATURED_SLUGS.includes(p.slug.toLowerCase()) &&
         !PRODUCTION_PROJECT_SLUGS.has(p.slug.toLowerCase()) &&
         !LAB_PROTOTYPE_SLUGS.has(p.slug.toLowerCase())
  )

  return {
    featured,
    clientAndInstitutional,
    labPrototypes,
    others,
    allPublic: publicProjects
  }
}
