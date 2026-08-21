# Product Requirements Document (PRD)
## AI Resume Analyzer — Built on n8n

**Version:** 1.0
**Owner:** [Your Name]
**Last Updated:** August 20, 2026

---

## 1. Overview

### 1.1 Problem Statement
Recruiters, hiring managers, and job seekers spend significant time manually reviewing resumes against job descriptions (JDs). There's no fast, consistent way to score resume-JD fit, extract structured candidate data, or get actionable feedback for improvement.

### 1.2 Solution
An automated Resume Analyzer that ingests a resume (PDF/DOCX) and optionally a job description, extracts structured data via LLM, scores fit, flags gaps, and returns a report — orchestrated entirely through n8n workflows, with a lightweight frontend for upload/results.

### 1.3 Target Users
- **Job seekers**: get resume feedback, ATS-compatibility score, keyword gaps vs. a target JD.
- **Recruiters/HR**: bulk-screen resumes against a JD, rank candidates, shortlist.
- **Small teams/startups**: replace manual first-pass screening.

### 1.4 Goals & Success Metrics
| Goal | Metric |
|---|---|
| Fast turnaround | Resume analyzed in < 30 seconds |
| Accuracy | Extracted fields (name, skills, experience) ≥ 90% accurate vs. manual review |
| Adoption | X resumes processed/week (define target) |
| Usefulness | Users rate feedback "actionable" (survey/thumbs) |

---

## 2. Requirements

### 2.1 Functional Requirements

**FR1 — Resume Ingestion**
- Accept PDF, DOCX, and plain text resumes.
- Support single upload (job seeker mode) and bulk upload/folder/email ingestion (recruiter mode).

**FR2 — Text Extraction & Parsing**
- Extract raw text from uploaded files (OCR fallback for scanned/image PDFs).
- Parse into structured fields: name, contact info, summary, skills, work experience, education, certifications, projects.

**FR3 — Job Description Matching (optional input)**
- Accept a JD (pasted text or URL/file).
- Compute a match score between resume and JD (skills overlap, experience relevance, keyword density).

**FR4 — AI-Powered Analysis**
- LLM generates: strengths, weaknesses, missing keywords, ATS-friendliness score, suggested improvements, seniority-level estimate.
- Optional: bias/inclusive-language check, grammar/formatting check.

**FR5 — Scoring & Ranking**
- Overall score (0–100) with sub-scores (skills match, experience match, formatting, keyword optimization).
- For recruiter/bulk mode: rank multiple candidates against one JD.

**FR6 — Report Generation**
- Structured JSON output (for API consumers).
- Human-readable report (PDF/HTML/email) with score breakdown and recommendations.

**FR7 — Storage & History**
- Store parsed resume data + analysis results (database).
- Allow retrieval of past analyses (history/dashboard).

**FR8 — Notifications**
- Email/Slack notification when analysis completes (especially for async bulk jobs).

**FR9 — Authentication (if multi-user)**
- User accounts, API keys for programmatic access, role-based access (job seeker vs. recruiter/admin).

### 2.2 Non-Functional Requirements

| Category | Requirement |
|---|---|
| Performance | Single resume processed within 30s; bulk batches processed asynchronously with queueing |
| Scalability | Handle concurrent uploads (queue-based via n8n + worker pattern) |
| Reliability | Retry logic on LLM/API failures; graceful error messages |
| Security | Encrypt resumes at rest; PII handling compliance (GDPR-aware); auto-delete option after N days |
| Cost control | Token usage monitoring for LLM calls; cap file size (e.g., 5MB) |
| Portability | n8n workflows exportable/importable (JSON); no hard vendor lock-in where possible |
| Observability | Logging of workflow executions, error alerting |

### 2.3 Out of Scope (v1)
- Video/audio resume analysis
- Real-time collaborative editing of resumes
- Full ATS replacement (this is a scoring/analysis tool, not an applicant tracking system)

---

## 3. Features (Prioritized)

### MVP (Phase 1)
1. Upload single resume (PDF/DOCX)
2. Text extraction + parsing into structured JSON
3. LLM analysis: summary, strengths/weaknesses, skills list
4. Basic score (0–100) with 2–3 sub-scores
5. Downloadable/viewable report
6. Simple web UI (upload form + results page)

### Phase 2 — JD Matching
7. Paste/upload job description
8. Resume-vs-JD match score + missing-keyword report
9. ATS-compatibility check (formatting, standard section headers, parsability)

### Phase 3 — Recruiter Mode
10. Bulk upload (multiple resumes at once, or folder/email ingestion via n8n triggers)
11. Candidate ranking table against a single JD
12. Export ranked list (CSV/Excel)
13. Shortlist/reject tagging

### Phase 4 — Enhancements
14. Resume improvement suggestions rewritten in-line ("suggested bullet rewrite")
15. Grammar/tone/bias check
16. Multi-language resume support
17. Analytics dashboard (trends across candidates, common skill gaps)
18. Slack/Email/Notion integration for recruiter notifications
19. API access for third-party integration (e.g., embed into a careers site)

---

## 4. n8n Architecture

### 4.1 Why n8n
n8n acts as the orchestration/automation backbone — handling file intake, calling parsing/LLM services, routing data to storage, and triggering notifications — without needing to hand-build a backend for every integration.

### 4.2 High-Level Workflow Design

**Workflow 1 — Resume Intake & Parsing**
```
Trigger (Webhook: file upload from frontend)
  → Extract file (Binary → text via HTTP Request node to a parsing service,
     e.g., pdf-parse/docx microservice, or n8n's built-in "Extract from File" node)
  → OCR fallback (if extracted text is empty/short → call OCR API)
  → Set/Structure node (clean raw text)
  → Return parsed text to next workflow (or continue in same workflow)
```

**Workflow 2 — AI Analysis**
```
Trigger (called from Workflow 1, or its own webhook)
  → HTTP Request node → LLM API (Claude via Anthropic API) with structured prompt
     - System prompt: "Extract structured resume data + analysis as JSON"
     - Input: resume text (+ JD text if provided)
  → Code node: validate/parse JSON response
  → IF node: JD provided?
      → Yes: second LLM call for match scoring
      → No: skip
  → Merge results
```

**Workflow 3 — Scoring & Storage**
```
  → Function/Code node: compute weighted composite score
  → Postgres/Airtable/Supabase node: store resume record + analysis + score
  → Generate report (HTML Template node → PDF via API, e.g., Gotenberg/PDFShift)
```

**Workflow 4 — Notification & Delivery**
```
  → Email node (send report to user)
  → Slack node (optional, notify recruiter channel)
  → Respond to Webhook node (return JSON to frontend)
```

**Workflow 5 — Bulk/Recruiter Batch Processing (Phase 3)**
```
Trigger (Webhook: bulk upload, or Email trigger, or Google Drive/S3 folder watch)
  → Split In Batches node (loop through each resume)
  → Sub-workflow call → Workflows 1–3 per resume
  → Aggregate node → compile ranked candidate list
  → Export node (Google Sheets/CSV) + notify recruiter
```

### 4.3 Key n8n Nodes You'll Use
- **Webhook** — intake trigger from frontend/API
- **Extract from File** — PDF/DOCX text extraction (or HTTP Request to a dedicated parser like `pdf-parse`, Apache Tika, or Affinda API)
- **HTTP Request** — calling Anthropic/OpenAI API, OCR API, PDF generation API
- **Code / Function** — JSON validation, scoring logic, data shaping
- **IF / Switch** — branching logic (JD provided? bulk vs single?)
- **Split In Batches** — bulk processing loop
- **Postgres / Supabase / Airtable** — data persistence
- **Send Email / Slack** — notifications
- **Respond to Webhook** — returning results to frontend
- **Error Trigger** — centralized error handling/alerting

### 4.4 Error Handling Strategy
- Every workflow has a paired **Error Trigger** workflow that logs failures and alerts (Slack/email).
- Retry-on-fail enabled for HTTP Request nodes (LLM/API calls) with exponential backoff.
- Dead-letter logging: failed resumes logged to a "needs review" table.

---

## 5. Tech Stack

| Layer | Recommendation | Notes |
|---|---|---|
| **Orchestration** | n8n (self-hosted via Docker, or n8n Cloud) | Core automation engine |
| **LLM** | Claude (Anthropic API) | Resume parsing, analysis, scoring rationale |
| **File Parsing** | `pdf-parse` / `mammoth` (DOCX) as a small Node.js microservice, or Affinda/Textract for higher accuracy | Called via HTTP Request node from n8n |
| **OCR (fallback)** | Google Vision API / Tesseract | For scanned/image-based resumes |
| **Database** | Supabase (Postgres) or Airtable (faster to prototype) | Stores resumes, parsed data, scores, history |
| **File Storage** | Supabase Storage / AWS S3 / Google Drive | Store original resume files |
| **PDF Report Generation** | Gotenberg / PDFShift / Puppeteer microservice | Converts HTML report → downloadable PDF |
| **Frontend** | React (Next.js) or simple HTML/Tailwind form | Upload UI + results dashboard |
| **Auth (if needed)** | Supabase Auth / Clerk | User accounts, API keys |
| **Hosting** | Vercel/Netlify (frontend) + Railway/Render/self-hosted VPS (n8n + microservices) | |
| **Monitoring** | n8n's built-in execution log + optional Sentry for microservices | |

### 5.1 Data Flow Summary
```
Frontend (upload) → n8n Webhook → Parse text → LLM analysis
   → Score → Store in DB → Generate report → Return to frontend / send email
```

---

## 6. UI/UX Design

### 6.1 Core Screens

**1. Upload Screen**
- Drag-and-drop resume upload (PDF/DOCX, max 5MB)
- Optional: paste job description textarea
- "Analyze" button → loading state (progress indicator, ~15–30s)

**2. Results Dashboard**
- Header: overall score (large, color-coded: red/yellow/green)
- Sub-score breakdown (radar chart or bar chart): Skills Match, Experience Relevance, ATS Compatibility, Formatting
- Extracted profile summary card (name, title, years of experience, top skills)
- "Strengths" and "Areas to Improve" — two-column list with icons
- Missing keywords (if JD provided) — tag/chip list
- Downloadable PDF report button
- "Re-analyze with different JD" option

**3. Recruiter Bulk View (Phase 3)**
- Table: candidate name, score, top skills, status (shortlist/reject/pending)
- Sortable/filterable by score
- Bulk export button (CSV)
- Click into a row → same results dashboard as above

**4. History Page**
- List of past analyses with date, score, JD used
- Search/filter

### 6.2 UI Principles
- **Clarity over density** — score front and center, details progressively disclosed
- **Trust signals** — show *why* a score was given (not a black box), cite specific resume lines
- **Fast feedback** — visible progress state during the 15–30s analysis window
- **Accessible** — color-blind-safe score colors (don't rely on color alone; use icons/labels too)

### 6.3 Suggested Component Library
- Tailwind CSS + shadcn/ui (React) for fast, clean components
- Recharts or Chart.js for score visualizations

---

## 7. Documentation Plan

Maintain the following docs (recommend a `/docs` folder or Notion space):

1. **README.md** — project overview, setup instructions, architecture diagram
2. **n8n Workflow Docs** — one doc per workflow (purpose, trigger, nodes, inputs/outputs, exported JSON backup)
3. **API Reference** — if exposing endpoints (webhook URLs, request/response schemas, auth)
4. **Data Schema Doc** — DB tables/fields (resumes, analyses, users, scores)
5. **Prompt Library** — versioned LLM prompts used for parsing/analysis/scoring, with example inputs/outputs
6. **Setup/Deployment Guide** — how to self-host n8n, environment variables, third-party API keys needed (Anthropic, OCR, storage)
7. **Runbook** — common failure modes and how to debug (e.g., "LLM returns malformed JSON," "OCR timeout")
8. **Changelog** — version history of workflow/feature changes

---

## 8. Open Questions / Decisions Needed
- Single-user tool vs. multi-tenant SaaS? (affects auth/DB design)
- Self-host n8n or use n8n Cloud?
- Which LLM primarily — Claude, GPT, or both (fallback)?
- Resume retention policy — how long to store uploaded files/data?
- Free tier vs. paid limits (if this becomes a product)?

---

## 9. Suggested Build Order
1. n8n Workflow 1 + 2 (parse + analyze) tested via Postman/webhook only
2. Add scoring logic + DB storage
3. Build minimal frontend (upload + results)
4. Add PDF report generation + email delivery
5. Add JD matching (Phase 2)
6. Add bulk/recruiter mode (Phase 3)
7. Polish UI, add history/dashboard, harden error handling
