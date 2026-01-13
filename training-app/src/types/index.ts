// Training System Types

export type TrainingStatus = "draft" | "in_review" | "approved" | "published" | "archived";

export type TaskType = "video" | "document" | "audio" | "embed" | "assessment";

export type QuestionType =
  | "multiple_choice"
  | "multi_select"
  | "true_false"
  | "fill_in_blank"
  | "matching"
  | "ordering";

export type KnowledgeSourceType = "url" | "document" | "text";

export type KnowledgeSourceStatus = "processing" | "ready" | "error";

export type CollaboratorRole = "viewer" | "editor" | "admin";

export type UserRole = "author" | "reviewer" | "admin";

// Database Models

export interface User {
  id: string;
  email: string;
  name: string;
  avatar_url: string | null;
  role: UserRole;
  created_at: string;
  updated_at: string;
}

export interface Training {
  id: string;
  title: string;
  description: string;
  status: TrainingStatus;
  version: number;
  author_id: string;
  created_at: string;
  updated_at: string;
  // Relations
  modules?: Module[];
  author?: User;
  collaborators?: Collaborator[];
}

export interface Module {
  id: string;
  training_id: string;
  title: string;
  description: string | null;
  order_index: number;
  created_at: string;
  updated_at: string;
  // Relations
  stickies?: Sticky[];
}

export interface Sticky {
  id: string;
  module_id: string;
  title: string;
  description: string | null;
  order_index: number;
  created_at: string;
  updated_at: string;
  // Relations
  tasks?: Task[];
}

export interface Task {
  id: string;
  sticky_id: string;
  title: string;
  type: TaskType;
  content_type: string | null;
  order_index: number;
  config: TaskConfig;
  created_at: string;
  updated_at: string;
  // Relations
  questions?: AssessmentQuestion[];
}

export interface TaskConfig {
  // Video/Audio/Embed task config
  url?: string;
  duration?: number;
  // Document task config
  content?: string;
  // Assessment task config
  passing_score?: number;
  retry_limit?: number;
  time_limit?: number;
  shuffle_questions?: boolean;
}

export interface AssessmentQuestion {
  id: string;
  task_id: string;
  type: QuestionType;
  prompt: string;
  options: QuestionOption[];
  correct_answer: string | string[];
  points: number;
  feedback?: QuestionFeedback;
  order_index: number;
  created_at: string;
  updated_at: string;
}

export interface QuestionOption {
  id: string;
  label: string;
  value: string;
}

export interface QuestionFeedback {
  correct?: string;
  incorrect?: string;
}

export interface KnowledgeSource {
  id: string;
  user_id: string;
  name: string;
  type: KnowledgeSourceType;
  url: string | null;
  content: string | null;
  status: KnowledgeSourceStatus;
  created_at: string;
  updated_at: string;
}

export interface Collaborator {
  id: string;
  training_id: string;
  user_id: string;
  role: CollaboratorRole;
  invited_at: string;
  // Relations
  user?: User;
}

export interface TrainingVersion {
  id: string;
  training_id: string;
  version: number;
  snapshot: Training;
  created_by: string;
  created_at: string;
  // Relations
  creator?: User;
}

export interface Comment {
  id: string;
  training_id: string;
  user_id: string;
  content: string;
  resolved: boolean;
  created_at: string;
  updated_at: string;
  // Relations
  user?: User;
}

// API Response Types

export interface ApiResponse<T> {
  data: T | null;
  error: ApiError | null;
}

export interface ApiError {
  message: string;
  code?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

// AI Types

export interface AISuggestion {
  id: string;
  content: string;
  confidence: number;
}

export interface AIGenerationRequest {
  prompt: string;
  knowledge_source_ids?: string[];
  context?: string;
}

export interface AIGeneratedTraining {
  title: string;
  description: string;
  modules: AIGeneratedModule[];
}

export interface AIGeneratedModule {
  title: string;
  description: string;
  stickies: AIGeneratedSticky[];
}

export interface AIGeneratedSticky {
  title: string;
  description: string;
  tasks: AIGeneratedTask[];
}

export interface AIGeneratedTask {
  title: string;
  type: TaskType;
  content?: string;
}
