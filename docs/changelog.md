# Changelog

All notable changes to the ResumeIQ AI Resume Analyzer project are documented in this file.

---

## [1.0.0] - 2026-08-20

### Added
- **Modern Web Frontend:**
  - Complete React 18 + Vite + Tailwind CSS responsive application.
  - Multi-step drag-and-drop resume upload with PDF/DOCX preview.
  - Interactive job description matching and scoring dashboard.
  - Dynamic score breakdown radar & radial metrics (Skills, Experience, ATS, Formatting).
  - Recruiter candidate table with batch ranking, sorting, filtering, and status controls (Shortlist, Pending, Reject).
  - Historical evaluations dashboard with search and detail modals.
- **n8n Orchestration Architecture:**
  - **Workflow 1:** Intake, binary decoding, file parsing, and OCR fallback.
  - **Workflow 2:** Structured LLM extraction and JD gap evaluation.
  - **Workflow 3:** Algorithmic weighted scoring and PostgreSQL/Supabase persistence.
  - **Workflow 4:** Webhook response delivery, HTML email generation, and Slack alerts.
  - **Workflow 5:** Recruiter batch processing, candidate ranking, and CSV export.
  - **Unified Master Pipeline:** Single-click importable JSON workflow for n8n.
- **Database & Infrastructure:**
  - Complete PostgreSQL DDL with relational schema and index optimization (`docs/data-schema.sql`).
  - Docker Compose multi-container configuration for self-hosted n8n and PostgreSQL.
  - Complete documentation suite with API specifications, prompt library, deployment guide, and operational runbook.
