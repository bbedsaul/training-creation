-- Training Content Authoring System - Initial Schema
-- This migration creates all core tables for the training authoring platform

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =============================================================================
-- ENUMS
-- =============================================================================

CREATE TYPE training_status AS ENUM ('draft', 'in_review', 'approved', 'published', 'archived');
CREATE TYPE task_type AS ENUM ('video', 'document', 'audio', 'embed', 'assessment');
CREATE TYPE question_type AS ENUM ('multiple_choice', 'multi_select', 'true_false', 'fill_in_blank', 'matching', 'ordering');
CREATE TYPE knowledge_source_type AS ENUM ('url', 'document', 'text');
CREATE TYPE knowledge_source_status AS ENUM ('processing', 'ready', 'error');
CREATE TYPE collaborator_role AS ENUM ('viewer', 'editor', 'admin');
CREATE TYPE user_role AS ENUM ('author', 'reviewer', 'admin');

-- =============================================================================
-- USERS TABLE
-- =============================================================================
-- Extends Supabase auth.users with application-specific fields

CREATE TABLE public.users (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT NOT NULL,
    name TEXT NOT NULL,
    avatar_url TEXT,
    role user_role NOT NULL DEFAULT 'author',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create index on email for lookups
CREATE INDEX idx_users_email ON public.users(email);

-- =============================================================================
-- TRAININGS TABLE
-- =============================================================================
-- Top-level container for training content

CREATE TABLE public.trainings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    description TEXT NOT NULL DEFAULT '',
    status training_status NOT NULL DEFAULT 'draft',
    version INTEGER NOT NULL DEFAULT 1,
    author_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create indexes for common queries
CREATE INDEX idx_trainings_author ON public.trainings(author_id);
CREATE INDEX idx_trainings_status ON public.trainings(status);
CREATE INDEX idx_trainings_created ON public.trainings(created_at DESC);

-- =============================================================================
-- MODULES TABLE
-- =============================================================================
-- Major sections within a training

CREATE TABLE public.modules (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    training_id UUID NOT NULL REFERENCES public.trainings(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT,
    order_index INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create indexes
CREATE INDEX idx_modules_training ON public.modules(training_id);
CREATE INDEX idx_modules_order ON public.modules(training_id, order_index);

-- =============================================================================
-- STICKIES TABLE
-- =============================================================================
-- Individual learning topics within a module

CREATE TABLE public.stickies (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    module_id UUID NOT NULL REFERENCES public.modules(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT,
    order_index INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create indexes
CREATE INDEX idx_stickies_module ON public.stickies(module_id);
CREATE INDEX idx_stickies_order ON public.stickies(module_id, order_index);

-- =============================================================================
-- TASKS TABLE
-- =============================================================================
-- Specific learning activities (videos, documents, assessments)

CREATE TABLE public.tasks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    sticky_id UUID NOT NULL REFERENCES public.stickies(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    type task_type NOT NULL,
    content_type TEXT,
    order_index INTEGER NOT NULL DEFAULT 0,
    config JSONB NOT NULL DEFAULT '{}',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create indexes
CREATE INDEX idx_tasks_sticky ON public.tasks(sticky_id);
CREATE INDEX idx_tasks_order ON public.tasks(sticky_id, order_index);
CREATE INDEX idx_tasks_type ON public.tasks(type);

-- =============================================================================
-- KNOWLEDGE SOURCES TABLE
-- =============================================================================
-- User-owned knowledge sources for AI context

CREATE TABLE public.knowledge_sources (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    type knowledge_source_type NOT NULL,
    url TEXT,
    content TEXT,
    status knowledge_source_status NOT NULL DEFAULT 'processing',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create indexes
CREATE INDEX idx_knowledge_sources_user ON public.knowledge_sources(user_id);
CREATE INDEX idx_knowledge_sources_status ON public.knowledge_sources(status);

-- =============================================================================
-- COLLABORATORS TABLE
-- =============================================================================
-- Training collaborators with role-based access

CREATE TABLE public.collaborators (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    training_id UUID NOT NULL REFERENCES public.trainings(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    role collaborator_role NOT NULL DEFAULT 'viewer',
    invited_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(training_id, user_id)
);

-- Create indexes
CREATE INDEX idx_collaborators_training ON public.collaborators(training_id);
CREATE INDEX idx_collaborators_user ON public.collaborators(user_id);

-- =============================================================================
-- TRAINING VERSIONS TABLE
-- =============================================================================
-- Version history snapshots for trainings

CREATE TABLE public.training_versions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    training_id UUID NOT NULL REFERENCES public.trainings(id) ON DELETE CASCADE,
    version INTEGER NOT NULL,
    snapshot JSONB NOT NULL,
    created_by UUID NOT NULL REFERENCES public.users(id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(training_id, version)
);

-- Create indexes
CREATE INDEX idx_training_versions_training ON public.training_versions(training_id);
CREATE INDEX idx_training_versions_version ON public.training_versions(training_id, version DESC);

-- =============================================================================
-- COMMENTS TABLE
-- =============================================================================
-- Comments on trainings for collaboration

CREATE TABLE public.comments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    training_id UUID NOT NULL REFERENCES public.trainings(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    resolved BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create indexes
CREATE INDEX idx_comments_training ON public.comments(training_id);
CREATE INDEX idx_comments_user ON public.comments(user_id);
CREATE INDEX idx_comments_resolved ON public.comments(training_id, resolved);

-- =============================================================================
-- ASSESSMENT QUESTIONS TABLE
-- =============================================================================
-- Questions for assessment tasks

CREATE TABLE public.assessment_questions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    task_id UUID NOT NULL REFERENCES public.tasks(id) ON DELETE CASCADE,
    type question_type NOT NULL,
    prompt TEXT NOT NULL,
    options JSONB NOT NULL DEFAULT '[]',
    correct_answer JSONB NOT NULL,
    points INTEGER NOT NULL DEFAULT 1,
    feedback JSONB,
    order_index INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create indexes
CREATE INDEX idx_assessment_questions_task ON public.assessment_questions(task_id);
CREATE INDEX idx_assessment_questions_order ON public.assessment_questions(task_id, order_index);

-- =============================================================================
-- UPDATED_AT TRIGGER FUNCTION
-- =============================================================================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply trigger to all tables with updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON public.users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_trainings_updated_at BEFORE UPDATE ON public.trainings
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_modules_updated_at BEFORE UPDATE ON public.modules
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_stickies_updated_at BEFORE UPDATE ON public.stickies
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_tasks_updated_at BEFORE UPDATE ON public.tasks
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_knowledge_sources_updated_at BEFORE UPDATE ON public.knowledge_sources
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_comments_updated_at BEFORE UPDATE ON public.comments
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_assessment_questions_updated_at BEFORE UPDATE ON public.assessment_questions
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
