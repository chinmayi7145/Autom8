# Database Schema & Entity Relationship Model

## Overview
ResumeIQ uses PostgreSQL (or Supabase) as its relational storage engine. The database captures the full lifecycle of a resume evaluation: raw ingestion, structured extraction, AI scoring breakdowns, candidate history, and recruiter batch screenings.

---

## Entity Relationship Diagram

```mermaid
erDiagram
    RESUMES ||--o| CANDIDATES : extracts
    RESUMES ||--o{ ANALYSES : generates
    CANDIDATES ||--o{ CANDIDATE_EXPERIENCES : has
    CANDIDATES ||--o{ CANDIDATE_EDUCATIONS : has
    JOB_DESCRIPTIONS ||--o{ ANALYSES : compares_with
    JOB_DESCRIPTIONS ||--o{ RECRUITER_BATCHES : targets
    RECRUITER_BATCHES ||--o{ RECRUITER_BATCH_CANDIDATES : contains
    CANDIDATES ||--o{ RECRUITER_BATCH_CANDIDATES : evaluated_in
    ANALYSES ||--o{ RECRUITER_BATCH_CANDIDATES : provides_metrics

    RESUMES {
        uuid id PK
        string file_name
        integer file_size_bytes
        string mime_type
        text raw_text
        boolean ocr_applied
        timestamp created_at
    }

    CANDIDATES {
        uuid id PK
        uuid resume_id FK
        string full_name
        string current_title
        string email
        string phone
        string location
        numeric years_of_experience
        string seniority_level
        text summary
    }

    ANALYSES {
        uuid id PK
        uuid resume_id FK
        uuid candidate_id FK
        uuid job_description_id FK
        integer overall_score
        integer skills_score
        integer experience_score
        integer ats_score
        integer formatting_score
        jsonb strengths
        jsonb improvements
        jsonb missing_keywords
        jsonb recommendations
        timestamp created_at
    }
```

---

## Tables & Field Definitions

### 1. `resumes`
Stores original file metadata, storage location, and extracted text after intake parsing.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY` | Unique identifier (v4 UUID) |
| `file_name` | `VARCHAR(255)` | `NOT NULL` | Original uploaded filename |
| `file_size_bytes` | `INTEGER` | `NOT NULL` | Size in bytes |
| `mime_type` | `VARCHAR(100)` | `NOT NULL` | `application/pdf`, `docx`, etc. |
| `storage_path` | `TEXT` | `NULLABLE` | S3 or local storage URI |
| `raw_text` | `TEXT` | `NOT NULL` | Extracted plaintext body |
| `ocr_applied` | `BOOLEAN` | `DEFAULT FALSE` | True if OCR was required |
| `created_at` | `TIMESTAMPTZ` | `DEFAULT NOW()` | Ingestion timestamp |

### 2. `candidates`
Structured profile data extracted by the LLM from the resume text.

| Column | Type | Description |
|---|---|---|
| `id` | `UUID` | Primary Key |
| `resume_id` | `UUID` | Foreign Key → `resumes.id` |
| `full_name` | `VARCHAR(255)` | Candidate full name |
| `current_title` | `VARCHAR(255)` | Detected job title |
| `email` | `VARCHAR(255)` | Contact email |
| `phone` | `VARCHAR(50)` | Phone number |
| `location` | `VARCHAR(255)` | City, Country / Remote status |
| `years_of_experience` | `NUMERIC(4,1)` | Total calculated years of relevant experience |
| `seniority_level` | `VARCHAR(50)` | Junior, Mid-Level, Senior, Lead, Executive |
| `summary` | `TEXT` | Executive summary synthesized by AI |

### 3. `analyses`
Comprehensive evaluation scores, category breakdowns, strengths, and recommendations.

| Column | Type | Description |
|---|---|---|
| `id` | `UUID` | Primary Key |
| `resume_id` | `UUID` | Foreign Key → `resumes.id` |
| `candidate_id` | `UUID` | Foreign Key → `candidates.id` |
| `job_description_id` | `UUID` | Foreign Key → `job_descriptions.id` (Nullable) |
| `overall_score` | `INTEGER` | Weighted 0–100 score |
| `skills_score` | `INTEGER` | 0–100 Skills alignment score |
| `experience_score` | `INTEGER` | 0–100 Experience relevance score |
| `ats_score` | `INTEGER` | 0–100 ATS parsability score |
| `formatting_score` | `INTEGER` | 0–100 Visual & layout score |
| `strengths` | `JSONB` | Array of highlighted achievements/strengths |
| `improvements` | `JSONB` | Array of actionable areas to improve |
| `missing_keywords` | `JSONB` | Array of missing skills/terms from the JD |
| `recommendations` | `JSONB` | Detailed action plan items |
| `created_at` | `TIMESTAMPTZ` | Timestamp of analysis |
