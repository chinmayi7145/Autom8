# ResumeIQ Operations & Troubleshooting Runbook

This runbook provides remediation steps for common operational incidents and workflow failures.

---

## Common Incidents & Fixes

### 1. `LLM Output JSON Parsing Error`
* **Symptoms:** Workflow fails at `JSON Validator & Sanitizer` node with `SyntaxError: Unexpected token`.
* **Root Cause:** LLM generated conversational markdown (` ```json ` wrapper or preamble text).
* **Remediation:**
  1. The code node includes a regex sanitizer: `text.replace(/```json\s*|```/g, '').trim()`.
  2. If the problem persists, increase temperature constraint to strict `0.0` or enforce structured tool outputs (Anthropic tool calling mode).

---

### 2. `Scanned PDF / Zero Text Extracted`
* **Symptoms:** Empty resume summary, `file_size` is > 1MB but parsed text length < 50 chars.
* **Root Cause:** Resume is a flat scanned raster image without OCR text layer.
* **Remediation:**
  1. Ensure OCR fallback node is enabled with an active OCR API Key (`OCR_SPACE_API_KEY` or Google Cloud Vision).
  2. Instruct the user to upload text-based PDF or Word `.docx` if OCR services are offline.

---

### 3. `n8n Webhook Timeout (524 / 504)`
* **Symptoms:** Frontend receives timeout after 30–60 seconds on bulk upload.
* **Root Cause:** Synchronous processing of large PDF files or LLM queue delays exceeding webhook timeout.
* **Remediation:**
  1. Switch long-running bulk batches to asynchronous processing: return `202 Accepted` immediately from Workflow 5.
  2. Poll or use Server-Sent Events / WebSockets for progress updates.
  3. Increase n8n webhook timeout setting in `.env`:
     ```env
     N8N_PAYLOAD_SIZE_MAX=32
     N8N_DEFAULT_BINARY_DATA_MODE=filesystem
     ```

---

### 4. `Postgres Connection Pool Exhaustion`
* **Symptoms:** n8n logs `error: remaining connection slots are reserved for non-replication superuser connections`.
* **Remediation:**
  1. Increase `max_connections` in `docker-compose.yml` Postgres command.
  2. Implement connection pooling via PgBouncer if deploying in high-concurrency production environments.
