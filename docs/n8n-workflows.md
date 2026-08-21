# n8n Workflow Architecture & Implementation Guide

## Overview

ResumeIQ leverages **n8n** as an orchestration engine. The automation pipeline is decoupled into modular sub-workflows that can be run independently or orchestrated together through the unified master pipeline.

```mermaid
flowchart TD
    A[Frontend / API Client] -->|Multipart Upload| WF1[Workflow 1: Intake & Parsing]
    WF1 -->|Extracted Text| WF2[Workflow 2: AI Analysis]
    WF2 -->|Structured Evaluation| WF3[Workflow 3: Scoring & Storage]
    WF3 -->|Persisted Record| WF4[Workflow 4: Notification & Delivery]
    WF4 -->|JSON Response / Email| A

    subgraph Batch Mode
    Recruiter[Recruiter Upload] --> WF5[Workflow 5: Bulk Batch Processor]
    WF5 -->|Loop each Resume| WF1
    WF5 -->|Aggregate & Rank| CandidateTable[Ranked Candidate Table]
    end
```

---

## 1. Workflow 1 — Resume Intake & Parsing
**File:** `n8n/workflow_1_intake_parsing.json`

### Purpose
Receives binary file uploads (`.pdf`, `.docx`, `.txt`), extracts raw textual content, applies OCR fallback if the file is scanned/flattened image, and standardizes character encoding.

### Node Breakdown
1. **Webhook Intake (`POST /webhook/resume-intake`)**: Listens for binary multipart requests.
2. **File Type Switch**: Routes by MIME type (`application/pdf` vs `application/vnd.openxmlformats-officedocument.wordprocessingml.document` vs `text/plain`).
3. **Extract From File Node**: Uses n8n's native text extraction.
4. **Length Check Condition (IF)**: If extracted text is under 150 characters (indicative of a scanned image), routes to the **OCR Fallback Node**.
5. **OCR Space / Vision API (HTTP Request)**: Runs OCR on image-based pages.
6. **Text Normalization (Code Node)**: Strips non-standard control characters, excessive whitespace, and preserves line structures for sections.

---

## 2. Workflow 2 — AI Analysis Engine
**File:** `n8n/workflow_2_ai_analysis.json`

### Purpose
Calls Anthropic Claude 3.7 Sonnet (or OpenAI GPT-4o) using strict system prompts to extract candidate entities, assess strengths, compute ATS suitability, and perform JD gap analysis.

### Node Breakdown
1. **Intake Sub-workflow Trigger**: Receives `$json.resumeText` and optional `$json.jobDescription`.
2. **Anthropic Claude API (HTTP Request Node)**:
   - System prompt sets recruiter evaluation guidelines.
   - Enforces structured JSON output.
   - Temperature set to `0.1` for maximum consistency.
3. **JSON Validator & Sanitizer (Code Node)**:
   - Validates schema structure.
   - Ensures fallback values for missing attributes.
4. **JD Condition (IF)**:
   - If `jobDescription` exists: runs keyword gap matcher and JD relevance calculation.
   - If absent: computes general ATS readiness and resume impact.

---

## 3. Workflow 3 — Scoring & Storage
**File:** `n8n/workflow_3_scoring_storage.json`

### Purpose
Applies algorithmic weighting to sub-scores, validates score ranges, and persists records into PostgreSQL/Supabase database tables.

### Node Breakdown
1. **Weighted Score Calculator (Code Node)**: Computes composite score from Skills (40%), Experience (35%), ATS (15%), and Formatting (10%).
2. **PostgreSQL Insert Candidate**: Stores candidate contact details and experience summary.
3. **PostgreSQL Insert Analysis**: Stores analysis scores, strengths, weaknesses, and missing keywords in JSONB columns.

---

## 4. Workflow 4 — Notification & Delivery
**File:** `n8n/workflow_4_notification_delivery.json`

### Purpose
Returns real-time JSON responses to the frontend client, triggers HTML email reports with executive summaries, and posts recruiter alerts to Slack.

### Node Breakdown
1. **Respond to Webhook Node**: Returns complete analysis JSON to the client immediately.
2. **Email Template Generator (HTML Node)**: Formats a scorecard and summary into responsive HTML.
3. **SMTP / SendGrid Node**: Dispatches the email if recipient email was provided.
4. **Slack Webhook (Optional)**: Posts a summary alert for recruiter review.

---

## 5. Workflow 5 — Bulk / Recruiter Batch Processing
**File:** `n8n/workflow_5_bulk_recruiter.json`

### Purpose
Orchestrates high-volume resume screening for recruitment teams against a single Job Description.

### Node Breakdown
1. **Bulk Webhook Trigger**: Accepts array of resume files.
2. **Split In Batches Node**: Batches candidates (size = 1) to prevent rate limits.
3. **Execute Sub-Workflow (Workflows 1-3)**: Evaluates each candidate against the common JD.
4. **Aggregate Candidates Node**: Compiles scores into a unified array.
5. **Ranking & Sorting (Code Node)**: Sorts candidates descending by `overallScore` and assigns rankings.
6. **CSV Export Node**: Builds downloadable CSV candidate ranking sheet.
