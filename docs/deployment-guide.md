# Deployment & Self-Hosting Guide

This guide walks you through setting up and running ResumeIQ locally or in production with Docker Compose.

---

## 1. Prerequisites
- **Docker** (v24.0+) & **Docker Compose** (v2.20+)
- **Node.js** (v18+ or v20+) for local frontend development
- **Anthropic API Key** (or OpenAI API Key)

---

## 2. Quickstart with Docker Compose

### Step 1: Clone and Configure Environment
Copy the environment template:
```bash
cp .env.example .env
```
Edit `.env` and insert your credentials (especially `ANTHROPIC_API_KEY` and `N8N_ENCRYPTION_KEY`).

### Step 2: Start n8n and PostgreSQL
```bash
docker compose up -d
```

Verify services are healthy:
```bash
docker compose ps
```

- **n8n Web UI:** [http://localhost:5678](http://localhost:5678)
- **PostgreSQL:** `localhost:5432` (Database: `resumeiq`)

---

## 3. Importing Workflows into n8n

1. Open your browser and navigate to `http://localhost:5678`.
2. Complete the initial owner account setup.
3. Click **Workflows** → **Import from File...**.
4. Select `n8n/resume_analyzer_full_pipeline.json` (or individual workflows from `/n8n/`).
5. Set up credentials for:
   - **Header Auth / Anthropic API**: Set header `x-api-key` = `ANTHROPIC_API_KEY`.
   - **Postgres Database**: Host: `postgres`, Database: `resumeiq`, User: `postgres`.
6. Toggle workflows to **Active**.

---

## 4. Running the Frontend

Navigate to the `FrontEnd` directory:
```bash
cd FrontEnd
npm install
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) to access the ResumeIQ application.

To configure the frontend to talk to your live n8n webhook:
1. In `FrontEnd/.env`, set:
   ```env
   VITE_API_BASE_URL=http://localhost:5678/webhook
   ```
2. The UI will dispatch uploads directly to your n8n workflows.
