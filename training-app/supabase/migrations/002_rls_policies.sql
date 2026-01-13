-- Training Content Authoring System - Row Level Security Policies
-- This migration enables RLS and creates access policies for all tables

-- =============================================================================
-- ENABLE ROW LEVEL SECURITY
-- =============================================================================

ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.trainings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.modules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.stickies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.knowledge_sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.collaborators ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.training_versions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assessment_questions ENABLE ROW LEVEL SECURITY;

-- =============================================================================
-- HELPER FUNCTIONS
-- =============================================================================

-- Check if user is owner or collaborator of a training
CREATE OR REPLACE FUNCTION is_training_member(training_uuid UUID)
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM public.trainings
        WHERE id = training_uuid AND author_id = auth.uid()
    ) OR EXISTS (
        SELECT 1 FROM public.collaborators
        WHERE training_id = training_uuid AND user_id = auth.uid()
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Check if user can edit a training (owner or editor/admin collaborator)
CREATE OR REPLACE FUNCTION can_edit_training(training_uuid UUID)
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM public.trainings
        WHERE id = training_uuid AND author_id = auth.uid()
    ) OR EXISTS (
        SELECT 1 FROM public.collaborators
        WHERE training_id = training_uuid
        AND user_id = auth.uid()
        AND role IN ('editor', 'admin')
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Get training_id from module_id
CREATE OR REPLACE FUNCTION get_training_from_module(module_uuid UUID)
RETURNS UUID AS $$
    SELECT training_id FROM public.modules WHERE id = module_uuid;
$$ LANGUAGE sql SECURITY DEFINER;

-- Get training_id from sticky_id
CREATE OR REPLACE FUNCTION get_training_from_sticky(sticky_uuid UUID)
RETURNS UUID AS $$
    SELECT m.training_id
    FROM public.stickies s
    JOIN public.modules m ON s.module_id = m.id
    WHERE s.id = sticky_uuid;
$$ LANGUAGE sql SECURITY DEFINER;

-- Get training_id from task_id
CREATE OR REPLACE FUNCTION get_training_from_task(task_uuid UUID)
RETURNS UUID AS $$
    SELECT m.training_id
    FROM public.tasks t
    JOIN public.stickies s ON t.sticky_id = s.id
    JOIN public.modules m ON s.module_id = m.id
    WHERE t.id = task_uuid;
$$ LANGUAGE sql SECURITY DEFINER;

-- =============================================================================
-- USERS POLICIES
-- =============================================================================

-- Users can view all users (for collaborator selection)
CREATE POLICY "Users can view all users"
    ON public.users FOR SELECT
    TO authenticated
    USING (true);

-- Users can update their own profile
CREATE POLICY "Users can update own profile"
    ON public.users FOR UPDATE
    TO authenticated
    USING (id = auth.uid())
    WITH CHECK (id = auth.uid());

-- Users can insert their own profile (on signup)
CREATE POLICY "Users can insert own profile"
    ON public.users FOR INSERT
    TO authenticated
    WITH CHECK (id = auth.uid());

-- =============================================================================
-- TRAININGS POLICIES
-- =============================================================================

-- Users can view trainings they own or collaborate on
CREATE POLICY "Users can view own or collaborated trainings"
    ON public.trainings FOR SELECT
    TO authenticated
    USING (is_training_member(id));

-- Users can create trainings
CREATE POLICY "Users can create trainings"
    ON public.trainings FOR INSERT
    TO authenticated
    WITH CHECK (author_id = auth.uid());

-- Users can update trainings they own or can edit
CREATE POLICY "Users can update trainings they can edit"
    ON public.trainings FOR UPDATE
    TO authenticated
    USING (can_edit_training(id))
    WITH CHECK (can_edit_training(id));

-- Only owners can delete trainings
CREATE POLICY "Only owners can delete trainings"
    ON public.trainings FOR DELETE
    TO authenticated
    USING (author_id = auth.uid());

-- =============================================================================
-- MODULES POLICIES
-- =============================================================================

-- Users can view modules of trainings they have access to
CREATE POLICY "Users can view modules of accessible trainings"
    ON public.modules FOR SELECT
    TO authenticated
    USING (is_training_member(training_id));

-- Users can insert modules to trainings they can edit
CREATE POLICY "Users can insert modules to editable trainings"
    ON public.modules FOR INSERT
    TO authenticated
    WITH CHECK (can_edit_training(training_id));

-- Users can update modules of trainings they can edit
CREATE POLICY "Users can update modules of editable trainings"
    ON public.modules FOR UPDATE
    TO authenticated
    USING (can_edit_training(training_id))
    WITH CHECK (can_edit_training(training_id));

-- Users can delete modules of trainings they can edit
CREATE POLICY "Users can delete modules of editable trainings"
    ON public.modules FOR DELETE
    TO authenticated
    USING (can_edit_training(training_id));

-- =============================================================================
-- STICKIES POLICIES
-- =============================================================================

-- Users can view stickies of trainings they have access to
CREATE POLICY "Users can view stickies of accessible trainings"
    ON public.stickies FOR SELECT
    TO authenticated
    USING (is_training_member(get_training_from_module(module_id)));

-- Users can insert stickies to trainings they can edit
CREATE POLICY "Users can insert stickies to editable trainings"
    ON public.stickies FOR INSERT
    TO authenticated
    WITH CHECK (can_edit_training(get_training_from_module(module_id)));

-- Users can update stickies of trainings they can edit
CREATE POLICY "Users can update stickies of editable trainings"
    ON public.stickies FOR UPDATE
    TO authenticated
    USING (can_edit_training(get_training_from_module(module_id)))
    WITH CHECK (can_edit_training(get_training_from_module(module_id)));

-- Users can delete stickies of trainings they can edit
CREATE POLICY "Users can delete stickies of editable trainings"
    ON public.stickies FOR DELETE
    TO authenticated
    USING (can_edit_training(get_training_from_module(module_id)));

-- =============================================================================
-- TASKS POLICIES
-- =============================================================================

-- Users can view tasks of trainings they have access to
CREATE POLICY "Users can view tasks of accessible trainings"
    ON public.tasks FOR SELECT
    TO authenticated
    USING (is_training_member(get_training_from_sticky(sticky_id)));

-- Users can insert tasks to trainings they can edit
CREATE POLICY "Users can insert tasks to editable trainings"
    ON public.tasks FOR INSERT
    TO authenticated
    WITH CHECK (can_edit_training(get_training_from_sticky(sticky_id)));

-- Users can update tasks of trainings they can edit
CREATE POLICY "Users can update tasks of editable trainings"
    ON public.tasks FOR UPDATE
    TO authenticated
    USING (can_edit_training(get_training_from_sticky(sticky_id)))
    WITH CHECK (can_edit_training(get_training_from_sticky(sticky_id)));

-- Users can delete tasks of trainings they can edit
CREATE POLICY "Users can delete tasks of editable trainings"
    ON public.tasks FOR DELETE
    TO authenticated
    USING (can_edit_training(get_training_from_sticky(sticky_id)));

-- =============================================================================
-- KNOWLEDGE SOURCES POLICIES
-- =============================================================================

-- Users can view their own knowledge sources
CREATE POLICY "Users can view own knowledge sources"
    ON public.knowledge_sources FOR SELECT
    TO authenticated
    USING (user_id = auth.uid());

-- Users can create their own knowledge sources
CREATE POLICY "Users can create own knowledge sources"
    ON public.knowledge_sources FOR INSERT
    TO authenticated
    WITH CHECK (user_id = auth.uid());

-- Users can update their own knowledge sources
CREATE POLICY "Users can update own knowledge sources"
    ON public.knowledge_sources FOR UPDATE
    TO authenticated
    USING (user_id = auth.uid())
    WITH CHECK (user_id = auth.uid());

-- Users can delete their own knowledge sources
CREATE POLICY "Users can delete own knowledge sources"
    ON public.knowledge_sources FOR DELETE
    TO authenticated
    USING (user_id = auth.uid());

-- =============================================================================
-- COLLABORATORS POLICIES
-- =============================================================================

-- Users can view collaborators of trainings they have access to
CREATE POLICY "Users can view collaborators of accessible trainings"
    ON public.collaborators FOR SELECT
    TO authenticated
    USING (is_training_member(training_id));

-- Only training owners can add collaborators
CREATE POLICY "Only owners can add collaborators"
    ON public.collaborators FOR INSERT
    TO authenticated
    WITH CHECK (EXISTS (
        SELECT 1 FROM public.trainings
        WHERE id = training_id AND author_id = auth.uid()
    ));

-- Only training owners can update collaborators
CREATE POLICY "Only owners can update collaborators"
    ON public.collaborators FOR UPDATE
    TO authenticated
    USING (EXISTS (
        SELECT 1 FROM public.trainings
        WHERE id = training_id AND author_id = auth.uid()
    ))
    WITH CHECK (EXISTS (
        SELECT 1 FROM public.trainings
        WHERE id = training_id AND author_id = auth.uid()
    ));

-- Only training owners can remove collaborators
CREATE POLICY "Only owners can remove collaborators"
    ON public.collaborators FOR DELETE
    TO authenticated
    USING (EXISTS (
        SELECT 1 FROM public.trainings
        WHERE id = training_id AND author_id = auth.uid()
    ));

-- =============================================================================
-- TRAINING VERSIONS POLICIES
-- =============================================================================

-- Users can view versions of trainings they have access to
CREATE POLICY "Users can view versions of accessible trainings"
    ON public.training_versions FOR SELECT
    TO authenticated
    USING (is_training_member(training_id));

-- Users can create versions of trainings they can edit
CREATE POLICY "Users can create versions of editable trainings"
    ON public.training_versions FOR INSERT
    TO authenticated
    WITH CHECK (can_edit_training(training_id) AND created_by = auth.uid());

-- Versions are immutable - no updates
-- Versions cannot be deleted (audit trail)

-- =============================================================================
-- COMMENTS POLICIES
-- =============================================================================

-- Users can view comments on trainings they have access to
CREATE POLICY "Users can view comments on accessible trainings"
    ON public.comments FOR SELECT
    TO authenticated
    USING (is_training_member(training_id));

-- Users can create comments on trainings they have access to
CREATE POLICY "Users can create comments on accessible trainings"
    ON public.comments FOR INSERT
    TO authenticated
    WITH CHECK (is_training_member(training_id) AND user_id = auth.uid());

-- Users can update their own comments
CREATE POLICY "Users can update own comments"
    ON public.comments FOR UPDATE
    TO authenticated
    USING (user_id = auth.uid())
    WITH CHECK (user_id = auth.uid());

-- Users can delete their own comments or training owners can delete any
CREATE POLICY "Users can delete own comments or owners can delete any"
    ON public.comments FOR DELETE
    TO authenticated
    USING (
        user_id = auth.uid() OR
        EXISTS (
            SELECT 1 FROM public.trainings
            WHERE id = training_id AND author_id = auth.uid()
        )
    );

-- =============================================================================
-- ASSESSMENT QUESTIONS POLICIES
-- =============================================================================

-- Users can view questions of trainings they have access to
CREATE POLICY "Users can view questions of accessible trainings"
    ON public.assessment_questions FOR SELECT
    TO authenticated
    USING (is_training_member(get_training_from_task(task_id)));

-- Users can create questions in trainings they can edit
CREATE POLICY "Users can create questions in editable trainings"
    ON public.assessment_questions FOR INSERT
    TO authenticated
    WITH CHECK (can_edit_training(get_training_from_task(task_id)));

-- Users can update questions in trainings they can edit
CREATE POLICY "Users can update questions in editable trainings"
    ON public.assessment_questions FOR UPDATE
    TO authenticated
    USING (can_edit_training(get_training_from_task(task_id)))
    WITH CHECK (can_edit_training(get_training_from_task(task_id)));

-- Users can delete questions in trainings they can edit
CREATE POLICY "Users can delete questions in editable trainings"
    ON public.assessment_questions FOR DELETE
    TO authenticated
    USING (can_edit_training(get_training_from_task(task_id)));
