# ResumeIQ API & Webhook Reference

This document outlines the REST endpoints and n8n webhook contracts for the ResumeIQ system.

---

## 1. Single Resume Analysis

### `POST /webhook/analyze-resume`
Submits a single resume for extraction, parsing, and scoring against an optional Job Description.

- **Content-Type:** `multipart/form-data`

#### Request Body
| Field | Type | Required | Description |
|---|---|---|---|
| `file` | `Binary (PDF / DOCX / TXT)` | **Yes** | The candidate resume file (max 10MB) |
| `jobDescription` | `String` | No | Target job description text to match against |
| `email` | `String` | No | Optional user email address for report dispatch |

#### Success Response (`200 OK`)
```json
{
  "id": "analysis-482a9f1b-21a4-4f4c",
  "fileName": "Alex_Morgan_Senior_Fullstack.pdf",
  "analyzedAt": "2026-08-20T19:21:00Z",
  "hasJobDescription": true,
  "scores": {
    "overall": 87,
    "skills": 92,
    "experience": 85,
    "atsCompatibility": 90,
    "formatting": 82
  },
  "candidate": {
    "name": "Alex Morgan",
    "email": "alex.morgan@example.com",
    "phone": "+1 (555) 234-5678",
    "location": "San Francisco, CA",
    "currentTitle": "Senior Full-Stack Engineer",
    "yearsOfExperience": 7.5,
    "seniorityLevel": "Senior",
    "summary": "Full-stack engineer with 7+ years building scalable SaaS platforms with React, Node.js, and TypeScript.",
    "skills": ["React", "TypeScript", "Node.js", "PostgreSQL", "Docker", "AWS", "GraphQL", "Tailwind CSS"]
  },
  "strengths": [
    {
      "id": "str-1",
      "title": "Strong Quantified Impact",
      "description": "Demonstrates measurable outcomes (e.g., 'reduced query latency by 42%', 'scaled to 1.2M MAU').",
      "category": "Impact"
    }
  ],
  "areasForImprovement": [
    {
      "id": "imp-1",
      "title": "Missing Cloud Architecture Certifications",
      "description": "JD prefers AWS Certified Solutions Architect; not found on resume.",
      "severity": "medium",
      "suggestion": "Highlight specific AWS infrastructure designs or obtain certification."
    }
  ],
  "missingKeywords": [
    { "keyword": "Kubernetes", "frequency": 0, "importance": "high" },
    { "keyword": "gRPC", "frequency": 0, "importance": "medium" }
  ],
  "atsBreakdown": {
    "score": 90,
    "hasStandardSections": true,
    "hasCleanFormatting": true,
    "isSingleColumn": true,
    "hasStandardFonts": true,
    "parsableContacts": true
  }
}
```

---

## 2. History & Past Analyses

### `GET /webhook/analysis-history`
Retrieves past resume analyses.

#### Query Parameters
- `limit` *(optional, default: 20)*: Number of records to return.
- `search` *(optional)*: Filter by candidate name or filename.

#### Response (`200 OK`)
```json
[
  {
    "id": "analysis-482a9f1b-21a4-4f4c",
    "fileName": "Alex_Morgan_Resume.pdf",
    "candidateName": "Alex Morgan",
    "overallScore": 87,
    "hasJobDescription": true,
    "jobTitle": "Staff Software Engineer",
    "createdAt": "2026-08-20T19:21:00Z"
  }
]
```

---

## 3. Recruiter Bulk Screening (Phase 3)

### `POST /webhook/recruiter/bulk-screen`
Accepts a batch of resume files and a target Job Description to process, score, and rank candidates.

- **Content-Type:** `multipart/form-data`

#### Request Body
| Field | Type | Description |
|---|---|---|
| `files[]` | `Array<Binary>` | Multiple resume files (up to 50 files) |
| `jobDescription` | `String` | The target role JD |
| `batchName` | `String` | Identifier for the screening campaign |

#### Response (`202 Accepted`)
```json
{
  "batchId": "batch-99b1c",
  "status": "processing",
  "resumesQueued": 15,
  "estimatedTimeSeconds": 45
}
```

### `PATCH /webhook/recruiter/candidate/:id/status`
Updates candidate status in a screening pipeline.

#### Request Body
```json
{
  "status": "shortlisted" // "shortlisted" | "pending" | "rejected"
}
```

---

## 4. Error Responses

All API errors return standardized JSON responses:

```json
{
  "error": {
    "code": "FILE_PARSING_ERROR",
    "message": "Unable to extract text from corrupted PDF. OCR fallback failed.",
    "status": 422,
    "timestamp": "2026-08-20T19:21:00Z"
  }
}
```

| HTTP Status | Error Code | Description |
|---|---|---|
| `400` | `INVALID_PAYLOAD` | Missing file or invalid form parameters |
| `413` | `FILE_TOO_LARGE` | Uploaded file exceeds 10MB limit |
| `422` | `PARSING_FAILED` | File could not be parsed into readable text |
| `502` | `LLM_GATEWAY_TIMEOUT` | Upstream Anthropic/OpenAI API failure after retries |
