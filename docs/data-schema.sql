-- ==============================================================================
-- ResumeIQ Database Schema (PostgreSQL / Supabase)
-- Version: 1.0.0
-- ==============================================================================

-- Create schema for ResumeIQ application if not exists
CREATE SCHEMA IF NOT EXISTS public;
CREATE SCHEMA IF NOT EXISTS n8n;

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- ------------------------------------------------------------------------------
-- 1. Resumes Table: Ingested file metadata and extracted raw text
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.resumes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    file_name VARCHAR(255) NOT NULL,
    file_size_bytes INTEGER NOT NULL,
    mime_type VARCHAR(100) NOT NULL,
    storage_path TEXT,
    raw_text TEXT NOT NULL,
    ocr_applied BOOLEAN DEFAULT FALSE,
    extraction_status VARCHAR(50) DEFAULT 'completed', -- 'pending', 'completed', 'failed'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ------------------------------------------------------------------------------
-- 2. Job Descriptions Table
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.job_descriptions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(255),
    company VARCHAR(255),
    raw_text TEXT NOT NULL,
    required_skills JSONB DEFAULT '[]'::jsonb,
    preferred_skills JSONB DEFAULT '[]'::jsonb,
    seniority_level VARCHAR(50),
    min_years_experience INTEGER,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ------------------------------------------------------------------------------
-- 3. Candidates Table: Structured profile extracted from resume
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.candidates (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    resume_id UUID REFERENCES public.resumes(id) ON DELETE CASCADE,
    full_name VARCHAR(255) NOT NULL,
    current_title VARCHAR(255),
    email VARCHAR(255),
    phone VARCHAR(50),
    location VARCHAR(255),
    linkedin_url TEXT,
    github_url TEXT,
    portfolio_url TEXT,
    years_of_experience NUMERIC(4, 1) DEFAULT 0,
    seniority_level VARCHAR(50), -- 'Junior', 'Mid-Level', 'Senior', 'Lead', 'Executive'
    summary TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ------------------------------------------------------------------------------
-- 4. Candidate Work Experience Items
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.candidate_experiences (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    candidate_id UUID REFERENCES public.candidates(id) ON DELETE CASCADE,
    company VARCHAR(255) NOT NULL,
    role VARCHAR(255) NOT NULL,
    location VARCHAR(255),
    start_date VARCHAR(50),
    end_date VARCHAR(50),
    is_current BOOLEAN DEFAULT FALSE,
    description TEXT,
    order_index INTEGER DEFAULT 0
);

-- ------------------------------------------------------------------------------
-- 5. Candidate Education Items
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.candidate_educations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    candidate_id UUID REFERENCES public.candidates(id) ON DELETE CASCADE,
    institution VARCHAR(255) NOT NULL,
    degree VARCHAR(255),
    field_of_study VARCHAR(255),
    graduation_year VARCHAR(20),
    gpa VARCHAR(20)
);

-- ------------------------------------------------------------------------------
-- 6. Analyses Table: AI evaluation, composite scoring, and feedback
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.analyses (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    resume_id UUID REFERENCES public.resumes(id) ON DELETE CASCADE,
    candidate_id UUID REFERENCES public.candidates(id) ON DELETE CASCADE,
    job_description_id UUID REFERENCES public.job_descriptions(id) ON DELETE SET NULL,
    has_job_description BOOLEAN DEFAULT FALSE,
    
    -- Scores (0 - 100)
    overall_score INTEGER NOT NULL CHECK (overall_score >= 0 AND overall_score <= 100),
    skills_score INTEGER NOT NULL CHECK (skills_score >= 0 AND skills_score <= 100),
    experience_score INTEGER NOT NULL CHECK (experience_score >= 0 AND experience_score <= 100),
    ats_score INTEGER NOT NULL CHECK (ats_score >= 0 AND ats_score <= 100),
    formatting_score INTEGER NOT NULL CHECK (formatting_score >= 0 AND formatting_score <= 100),
    
    -- AI Generated Insights (Stored as JSON arrays / objects)
    strengths JSONB DEFAULT '[]'::jsonb,
    improvements JSONB DEFAULT '[]'::jsonb,
    missing_keywords JSONB DEFAULT '[]'::jsonb,
    recommendations JSONB DEFAULT '[]'::jsonb,
    ats_breakdown JSONB DEFAULT '{}'::jsonb,
    score_explanations JSONB DEFAULT '{}'::jsonb,
    
    -- Metadata
    model_used VARCHAR(100) DEFAULT 'claude-3-7-sonnet',
    tokens_consumed INTEGER DEFAULT 0,
    processing_time_ms INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ------------------------------------------------------------------------------
-- 7. Recruiter Batches (Phase 3 Bulk Processing)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.recruiter_batches (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    batch_name VARCHAR(255) NOT NULL,
    job_description_id UUID REFERENCES public.job_descriptions(id) ON DELETE CASCADE,
    total_resumes INTEGER DEFAULT 0,
    processed_count INTEGER DEFAULT 0,
    status VARCHAR(50) DEFAULT 'processing', -- 'processing', 'completed', 'failed'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP WITH TIME ZONE
);

CREATE TABLE IF NOT EXISTS public.recruiter_batch_candidates (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    batch_id UUID REFERENCES public.recruiter_batches(id) ON DELETE CASCADE,
    candidate_id UUID REFERENCES public.candidates(id) ON DELETE CASCADE,
    analysis_id UUID REFERENCES public.analyses(id) ON DELETE CASCADE,
    rank_position INTEGER,
    status VARCHAR(50) DEFAULT 'pending', -- 'shortlisted', 'pending', 'rejected'
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ------------------------------------------------------------------------------
-- Indexes for High Performance Queries
-- ------------------------------------------------------------------------------
CREATE INDEX IF NOT EXISTS idx_candidates_resume_id ON public.candidates(resume_id);
CREATE INDEX IF NOT EXISTS idx_analyses_candidate_id ON public.analyses(candidate_id);
CREATE INDEX IF NOT EXISTS idx_analyses_created_at ON public.analyses(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_batch_candidates_batch_id ON public.recruiter_batch_candidates(batch_id);
CREATE INDEX IF NOT EXISTS idx_batch_candidates_rank ON public.recruiter_batch_candidates(rank_position ASC);
