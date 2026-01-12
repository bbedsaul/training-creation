# Training Content Authoring System - Development Task List

> **Tech Stack:** Next.js 14 (App Router), TypeScript, PostgreSQL (Supabase), Tailwind CSS, Supabase Auth
> 
> **Estimation:** ~1 story point per task (2-4 hours each)
> 
> **Total Tasks:** 207 tasks across 18 phases
>
> **Key Feature:** AI-Assisted Inputs - Every text field includes AI suggestions via ✨ sparkle button

---

## Phase 1: Project Setup & Configuration (12 tasks)

### 1.1 Initial Project Setup
- [ ] 1.1.1 Create new Next.js 14 project with TypeScript and App Router
- [ ] 1.1.2 Configure Tailwind CSS with custom theme (colors, fonts, spacing)
- [ ] 1.1.3 Set up ESLint and Prettier configuration
- [ ] 1.1.4 Create folder structure (app, components, lib, types, hooks, utils)
- [ ] 1.1.5 Configure path aliases in tsconfig.json (@/components, @/lib, etc.)

### 1.2 Environment & Dependencies
- [ ] 1.2.1 Install and configure Supabase client (@supabase/supabase-js)
- [ ] 1.2.2 Set up environment variables (.env.local template)
- [ ] 1.2.3 Install UI dependencies (lucide-react icons, clsx, tailwind-merge)
- [ ] 1.2.4 Install form handling (react-hook-form, zod validation)
- [ ] 1.2.5 Install drag-and-drop library (@dnd-kit/core, @dnd-kit/sortable)
- [ ] 1.2.6 Install rich text editor (tiptap or similar)
- [ ] 1.2.7 Create global types file (types/index.ts)

---

## Phase 2: Database Schema & Supabase Setup (15 tasks)

### 2.1 Supabase Project Setup
- [ ] 2.1.1 Create Supabase project and configure settings
- [ ] 2.1.2 Enable Row Level Security (RLS) on all tables
- [ ] 2.1.3 Configure Supabase Auth providers (Google, GitHub OAuth)

### 2.2 Core Tables
- [ ] 2.2.1 Create `users` table (id, email, name, avatar_url, role, created_at)
- [ ] 2.2.2 Create `trainings` table (id, title, description, status, version, author_id, created_at, updated_at)
- [ ] 2.2.3 Create `modules` table (id, training_id, title, description, order_index)
- [ ] 2.2.4 Create `stickies` table (id, module_id, title, description, order_index)
- [ ] 2.2.5 Create `tasks` table (id, sticky_id, title, type, content_type, order_index, config)

### 2.3 Supporting Tables
- [ ] 2.3.1 Create `knowledge_sources` table (id, user_id, name, type, url, content, status)
- [ ] 2.3.2 Create `collaborators` table (id, training_id, user_id, role, invited_at)
- [ ] 2.3.3 Create `training_versions` table (id, training_id, version, snapshot, created_by, created_at)
- [ ] 2.3.4 Create `comments` table (id, training_id, user_id, content, resolved, created_at)
- [ ] 2.3.5 Create `assessment_questions` table (id, task_id, type, prompt, options, correct_answer, points)

### 2.4 RLS Policies
- [ ] 2.4.1 Write RLS policies for trainings (owner and collaborator access)
- [ ] 2.4.2 Write RLS policies for modules, stickies, tasks (inherit from training)
- [ ] 2.4.3 Write RLS policies for knowledge_sources (user-owned)
- [ ] 2.4.4 Write RLS policies for collaborators (training owner can manage)

---

## Phase 3: Authentication System (12 tasks)

### 3.1 Auth Configuration
- [ ] 3.1.1 Create Supabase auth helper functions (lib/supabase/auth.ts)
- [ ] 3.1.2 Create auth context provider (providers/AuthProvider.tsx)
- [ ] 3.1.3 Create useAuth hook for accessing auth state

### 3.2 Auth Pages
- [ ] 3.2.1 Create login page layout (app/(auth)/login/page.tsx)
- [ ] 3.2.2 Build login form with email/password
- [ ] 3.2.3 Add OAuth buttons (Google, GitHub)
- [ ] 3.2.4 Create signup page with form validation
- [ ] 3.2.5 Create forgot password page
- [ ] 3.2.6 Create reset password page

### 3.3 Auth Middleware & Protection
- [ ] 3.3.1 Create auth middleware for protected routes
- [ ] 3.3.2 Create AuthGuard component for client-side protection
- [ ] 3.3.3 Handle auth callback route (app/auth/callback/route.ts)
- [ ] 3.3.4 Implement logout functionality

---

## Phase 4: Layout & Navigation Components (14 tasks)

### 4.1 Core Layout
- [ ] 4.1.1 Create root layout with providers (app/layout.tsx)
- [ ] 4.1.2 Create authenticated layout wrapper (app/(dashboard)/layout.tsx)
- [ ] 4.1.3 Create mobile-first responsive container component

### 4.2 Header Components
- [ ] 4.2.1 Create MobileHeader component with title and actions
- [ ] 4.2.2 Create HeaderBackButton component
- [ ] 4.2.3 Create HeaderActionButton component
- [ ] 4.2.4 Create UserAvatar component

### 4.3 Navigation Components
- [ ] 4.3.1 Create BottomNav component with 5 tabs
- [ ] 4.3.2 Create BottomNavItem component with icon and label
- [ ] 4.3.3 Create SideMenu drawer component
- [ ] 4.3.4 Create SideMenuOverlay component
- [ ] 4.3.5 Create navigation state hook (useNavigation)

### 4.4 Desktop Navigation
- [ ] 4.4.1 Create DesktopSidebar component
- [ ] 4.4.2 Create responsive navigation switcher (mobile vs desktop)
- [ ] 4.4.3 Create Breadcrumb component for desktop

---

## Phase 5: Shared UI Components (24 tasks)

### 5.1 Button Components
- [ ] 5.1.1 Create Button component with variants (primary, secondary, accent, danger)
- [ ] 5.1.2 Create IconButton component
- [ ] 5.1.3 Create FloatingActionButton (FAB) component
- [ ] 5.1.4 Create ButtonGroup component

### 5.2 Form Components
- [ ] 5.2.1 Create Input component with label and error states
- [ ] 5.2.2 Create Textarea component with auto-resize
- [ ] 5.2.3 Create Select component
- [ ] 5.2.4 Create Checkbox component
- [ ] 5.2.5 Create Toggle/Switch component
- [ ] 5.2.6 Create FormGroup wrapper component
- [ ] 5.2.7 Create SearchInput component with clear button

### 5.3 AI-Assisted Input Components
- [ ] 5.3.1 Create AISparkleButton component (loading, hover states)
- [ ] 5.3.2 Create AIInput component (input + sparkle button)
- [ ] 5.3.3 Create AITextarea component (textarea + sparkle button)
- [ ] 5.3.4 Create AISuggestionsPopover component
- [ ] 5.3.5 Create AISuggestionItem component (selectable)
- [ ] 5.3.6 Create AICustomPromptModal component

### 5.4 Display Components
- [ ] 5.4.1 Create StatusBadge component (draft, in_review, approved, published, archived)
- [ ] 5.4.2 Create ProgressBar component
- [ ] 5.4.3 Create Card component with variants
- [ ] 5.4.4 Create EmptyState component
- [ ] 5.4.5 Create Skeleton loader components
- [ ] 5.4.6 Create Spinner component
- [ ] 5.4.7 Create Avatar component with fallback initials

---

## Phase 6: Modal & Overlay Components (10 tasks)

### 6.1 Modal System
- [ ] 6.1.1 Create Modal component with sizes (sm, md, lg)
- [ ] 6.1.2 Create ModalHeader component
- [ ] 6.1.3 Create ModalContent component
- [ ] 6.1.4 Create ModalFooter component
- [ ] 6.1.5 Create useModal hook for open/close state

### 6.2 Sheet & Overlay Components
- [ ] 6.2.1 Create BottomSheet component with drag handle
- [ ] 6.2.2 Create SheetHeader component
- [ ] 6.2.3 Create SheetActions list component
- [ ] 6.2.4 Create Toast notification component
- [ ] 6.2.5 Create useToast hook with toast queue

---

## Phase 7: Dashboard Screen (10 tasks)

### 7.1 Dashboard Layout
- [ ] 7.1.1 Create dashboard page (app/(dashboard)/page.tsx)
- [ ] 7.1.2 Create WelcomeSection component
- [ ] 7.1.3 Create StatsGrid component (4 stat cards)
- [ ] 7.1.4 Create StatCard component with icon and value

### 7.2 Dashboard Sections
- [ ] 7.2.1 Create QuickActions component (New Training, AI Generate buttons)
- [ ] 7.2.2 Create RecentTrainings section with limit
- [ ] 7.2.3 Create PendingReviews section
- [ ] 7.2.4 Create ReviewCard component

### 7.3 Dashboard Data
- [ ] 7.3.1 Create dashboard data fetching hook (useDashboardData)
- [ ] 7.3.2 Create dashboard API route for aggregated stats

---

## Phase 8: Trainings List Screen (14 tasks)

### 8.1 Trainings List Page
- [ ] 8.1.1 Create trainings list page (app/(dashboard)/trainings/page.tsx)
- [ ] 8.1.2 Create TrainingsHeader component
- [ ] 8.1.3 Create FilterChips component (status filters)
- [ ] 8.1.4 Create useTrainingsFilter hook

### 8.2 Training Card
- [ ] 8.2.1 Create TrainingCard component
- [ ] 8.2.2 Create TrainingCardHeader (status, options menu)
- [ ] 8.2.3 Create TrainingCardMeta (date, modules count)
- [ ] 8.2.4 Create TrainingCardProgress component
- [ ] 8.2.5 Create CollaboratorAvatars component

### 8.3 Training Actions
- [ ] 8.3.1 Create TrainingOptionsSheet component
- [ ] 8.3.2 Create DeleteConfirmModal component
- [ ] 8.3.3 Create CloneTrainingModal component
- [ ] 8.3.4 Create BulkActionsBar component

### 8.4 Data Fetching
- [ ] 8.4.1 Create trainings list API route with filtering
- [ ] 8.4.2 Create useTrainings hook with SWR/React Query

---

## Phase 9: Create Training Flow (8 tasks)

### 9.1 Create Training Page
- [ ] 9.1.1 Create new training page (app/(dashboard)/trainings/new/page.tsx)
- [ ] 9.1.2 Create CreateTrainingForm component
- [ ] 9.1.3 Create WorkflowToggle component
- [ ] 9.1.4 Create AICreateOption component (link to AI generator)

### 9.2 Create Training Logic
- [ ] 9.2.1 Create training creation API route (POST /api/trainings)
- [ ] 9.2.2 Create form validation schema (Zod)
- [ ] 9.2.3 Handle form submission with loading state
- [ ] 9.2.4 Redirect to editor after creation

---

## Phase 10: Training Editor - Core (22 tasks)

### 10.1 Editor Layout
- [ ] 10.1.1 Create editor page (app/(dashboard)/trainings/[id]/edit/page.tsx)
- [ ] 10.1.2 Create EditorLayout component
- [ ] 10.1.3 Create EditorHeader component (title, description inputs)
- [ ] 10.1.4 Create EditorActionBar component (save, history, share, submit)
- [ ] 10.1.5 Create ActionChip component

### 10.2 Module Tree Structure
- [ ] 10.2.1 Create ModuleTree container component
- [ ] 10.2.2 Create ModuleTreeHeader component (title + add button)
- [ ] 10.2.3 Create ModuleItem component (collapsible)
- [ ] 10.2.4 Create ModuleHeader component (drag handle, number, title, count)
- [ ] 10.2.5 Create StickyItem component (collapsible)
- [ ] 10.2.6 Create StickyHeader component
- [ ] 10.2.7 Create TaskItem component
- [ ] 10.2.8 Create TaskIcon component (by type)
- [ ] 10.2.9 Create TaskStatusIndicator component

### 10.3 Add/Edit Items
- [ ] 10.3.1 Create AddModuleModal component
- [ ] 10.3.2 Create AddStickyModal component
- [ ] 10.3.3 Create AddTaskSheet component (task type selector)
- [ ] 10.3.4 Create TaskTypeCard component

### 10.4 Drag and Drop
- [ ] 10.4.1 Set up DndContext for editor
- [ ] 10.4.2 Implement module drag-and-drop reordering
- [ ] 10.4.3 Implement sticky drag-and-drop reordering
- [ ] 10.4.4 Implement task drag-and-drop reordering
- [ ] 10.4.5 Create drag overlay component
- [ ] 10.4.6 Handle order persistence to database

---

## Phase 11: Training Editor - Task Editors (22 tasks)

### 11.1 Content Task Editor
- [ ] 11.1.1 Create TaskEditorModal wrapper component
- [ ] 11.1.2 Create VideoTaskEditor component (URL input with AI title suggestions)
- [ ] 11.1.3 Create DocumentTaskEditor component (rich text with AI)
- [ ] 11.1.4 Create AudioTaskEditor component (URL input with AI)
- [ ] 11.1.5 Create EmbedTaskEditor component (URL/code input)
- [ ] 11.1.6 Create RichTextEditor component using Tiptap

### 11.2 AI Rich Text Features
- [ ] 11.2.1 Create AIRichTextToolbar component
- [ ] 11.2.2 Create AIContentAssistPanel component
- [ ] 11.2.3 Implement "Generate Content" action
- [ ] 11.2.4 Implement "Expand Selection" action
- [ ] 11.2.5 Implement "Rewrite & Improve" action
- [ ] 11.2.6 Implement "Summarize" action

### 11.3 Assessment Editor
- [ ] 11.3.1 Create AssessmentEditor component
- [ ] 11.3.2 Create AssessmentSettings component (passing score, retry limit)
- [ ] 11.3.3 Create QuestionsList component
- [ ] 11.3.4 Create QuestionCard component
- [ ] 11.3.5 Create AddQuestionSheet component (question type selector)

### 11.4 Question Type Editors
- [ ] 11.4.1 Create MultipleChoiceEditor component (with AI option generation)
- [ ] 11.4.2 Create TrueFalseEditor component
- [ ] 11.4.3 Create FillInBlankEditor component
- [ ] 11.4.4 Create MatchingEditor component
- [ ] 11.4.5 Create OrderingEditor component

---

## Phase 12: Training Editor - Workflow & Collaboration (12 tasks)

### 12.1 Workflow Features
- [ ] 12.1.1 Create WorkflowModal component
- [ ] 12.1.2 Create WorkflowStepper component (visual status progression)
- [ ] 12.1.3 Create SubmitForReviewForm component
- [ ] 12.1.4 Create workflow API routes (submit, approve, reject, publish)
- [ ] 12.1.5 Handle status transitions with validation

### 12.2 Version History
- [ ] 12.2.1 Create VersionHistoryModal component
- [ ] 12.2.2 Create VersionItem component
- [ ] 12.2.3 Create version comparison view
- [ ] 12.2.4 Implement version restore functionality
- [ ] 12.2.5 Create version snapshot on publish

### 12.3 Collaboration
- [ ] 12.3.1 Create CollaboratorsModal component
- [ ] 12.3.2 Create InviteCollaboratorForm component
- [ ] 12.3.3 Create CollaboratorItem component with role selector

---

## Phase 13: AI Generation System (24 tasks)

### 13.1 AI Generator Page (Full Training)
- [ ] 13.1.1 Create AI generator page (app/(dashboard)/ai/page.tsx)
- [ ] 13.1.2 Create AIHeader component (icon, title, description)
- [ ] 13.1.3 Create AIForm container component
- [ ] 13.1.4 Create PromptInput component (textarea with char count)
- [ ] 13.1.5 Create KnowledgeSourceSelector component
- [ ] 13.1.6 Create SourceChip component (selectable)
- [ ] 13.1.7 Create GenerateButton component

### 13.2 Full Generation Flow
- [ ] 13.2.1 Create GeneratingState component (progress, status messages)
- [ ] 13.2.2 Create generation API route (POST /api/ai/generate)
- [ ] 13.2.3 Integrate Llama API for content generation
- [ ] 13.2.4 Create prompt templates for training generation
- [ ] 13.2.5 Handle streaming response display

### 13.3 Review Generated Content
- [ ] 13.3.1 Create GenerationResults component
- [ ] 13.3.2 Create GeneratedTitleCard component (editable)
- [ ] 13.3.3 Create GeneratedModuleCard component
- [ ] 13.3.4 Create ModuleActions component (accept, edit, regenerate)
- [ ] 13.3.5 Create AcceptAllButton component
- [ ] 13.3.6 Handle saving generated content to database

### 13.4 Inline AI Suggestions API
- [ ] 13.4.1 Create suggestions API route (POST /api/ai/suggest)
- [ ] 13.4.2 Create context builder utility (gather parent context)
- [ ] 13.4.3 Create field-specific prompt templates
- [ ] 13.4.4 Implement suggestion caching (5 min TTL)
- [ ] 13.4.5 Create useAISuggestions hook

### 13.5 AI Content Actions API
- [ ] 13.5.1 Create content generation API (POST /api/ai/generate-content)
- [ ] 13.5.2 Implement expand content action
- [ ] 13.5.3 Implement rewrite/improve action
- [ ] 13.5.4 Implement summarize action
- [ ] 13.5.5 Create useAIContent hook

### 13.6 AI Assessment Generation
- [ ] 13.6.1 Create questions API (POST /api/ai/generate-questions)
- [ ] 13.6.2 Create AIQuestionGenerator modal component
- [ ] 13.6.3 Implement answer option generation
- [ ] 13.6.4 Implement feedback generation
- [ ] 13.6.5 Create useAIAssessment hook

---

## Phase 14: Knowledge Base System (12 tasks)

### 14.1 Knowledge Base Page
- [ ] 14.1.1 Create knowledge base page (app/(dashboard)/knowledge/page.tsx)
- [ ] 14.1.2 Create KBHeader component
- [ ] 14.1.3 Create KBStats component (total, ready, processing counts)
- [ ] 14.1.4 Create KBActionButtons component (upload, add URL, add text)

### 14.2 Source List
- [ ] 14.2.1 Create KBSourceList component
- [ ] 14.2.2 Create KBSourceItem component
- [ ] 14.2.3 Create SourceTypeIcon component
- [ ] 14.2.4 Create SourceDetailSheet component

### 14.3 Add Sources
- [ ] 14.3.1 Create AddURLModal component
- [ ] 14.3.2 Create AddTextModal component
- [ ] 14.3.3 Create FileUploadZone component (drag & drop)
- [ ] 14.3.4 Create knowledge source API routes (CRUD operations)

---

## Phase 15: Profile & Settings (12 tasks)

### 15.1 Profile Screen
- [ ] 15.1.1 Create profile page (app/(dashboard)/profile/page.tsx)
- [ ] 15.1.2 Create ProfileHeader component (avatar, name, email, role)
- [ ] 15.1.3 Create ProfileStats component
- [ ] 15.1.4 Create ProfileMenu component

### 15.2 Settings Screen
- [ ] 15.2.1 Create settings page (app/(dashboard)/settings/page.tsx)
- [ ] 15.2.2 Create SettingsSection component (collapsible)
- [ ] 15.2.3 Create SettingRow component
- [ ] 15.2.4 Create NotificationSettings section
- [ ] 15.2.5 Create EditorSettings section
- [ ] 15.2.6 Create AISettings section
- [ ] 15.2.7 Create DisplaySettings section
- [ ] 15.2.8 Create user settings API routes

---

## Phase 16: Help & Analytics (8 tasks)

### 16.1 Help Screen
- [ ] 16.1.1 Create help page (app/(dashboard)/help/page.tsx)
- [ ] 16.1.2 Create FAQSection component with search
- [ ] 16.1.3 Create FAQItem component (expandable)
- [ ] 16.1.4 Create QuickLinksGrid component
- [ ] 16.1.5 Create ContactSupport component

### 16.2 Analytics Screen
- [ ] 16.2.1 Create analytics page (app/(dashboard)/analytics/page.tsx)
- [ ] 16.2.2 Create AnalyticsStats component
- [ ] 16.2.3 Create ActivityChart component (simple bar chart)

---

## Phase 17: Preview & Polish (10 tasks)

### 17.1 Training Preview
- [ ] 17.1.1 Create preview page (app/(dashboard)/trainings/[id]/preview/page.tsx)
- [ ] 17.1.2 Create PreviewHeader component
- [ ] 17.1.3 Create PreviewProgress component
- [ ] 17.1.4 Create VideoPreview component
- [ ] 17.1.5 Create DocumentPreview component
- [ ] 17.1.6 Create AssessmentPreview component
- [ ] 17.1.7 Create PreviewNavigation component

### 17.2 Onboarding
- [ ] 17.2.1 Create OnboardingOverlay component
- [ ] 17.2.2 Create onboarding state persistence
- [ ] 17.2.3 Create feature highlight tooltips

---

## Phase 18: Testing & Deployment (8 tasks)

### 18.1 Testing
- [ ] 18.1.1 Set up Jest and React Testing Library
- [ ] 18.1.2 Write unit tests for utility functions
- [ ] 18.1.3 Write component tests for core UI components
- [ ] 18.1.4 Write integration tests for auth flow
- [ ] 18.1.5 Write E2E tests for critical user flows (Playwright)

### 18.2 Deployment
- [ ] 18.2.1 Configure production environment variables
- [ ] 18.2.2 Set up CI/CD pipeline (GitHub Actions)
- [ ] 18.2.3 Deploy to Hostinger or Vercel

---

## Summary

| Phase | Tasks | Description |
|-------|-------|-------------|
| 1 | 12 | Project Setup & Configuration |
| 2 | 15 | Database Schema & Supabase Setup |
| 3 | 12 | Authentication System |
| 4 | 14 | Layout & Navigation Components |
| 5 | 24 | Shared UI Components (incl. AI inputs) |
| 6 | 10 | Modal & Overlay Components |
| 7 | 10 | Dashboard Screen |
| 8 | 14 | Trainings List Screen |
| 9 | 8 | Create Training Flow |
| 10 | 22 | Training Editor - Core |
| 11 | 22 | Training Editor - Task Editors (incl. AI) |
| 12 | 12 | Training Editor - Workflow & Collaboration |
| 13 | 24 | AI Generation System (Full + Inline) |
| 14 | 12 | Knowledge Base System |
| 15 | 12 | Profile & Settings |
| 16 | 8 | Help & Analytics |
| 17 | 10 | Preview & Polish |
| 18 | 8 | Testing & Deployment |
| **Total** | **207** | |

---

## Progress Tracking

### Overall Progress
- [ ] Phase 1: Project Setup (0/12)
- [ ] Phase 2: Database (0/15)
- [ ] Phase 3: Authentication (0/12)
- [ ] Phase 4: Navigation (0/14)
- [ ] Phase 5: UI Components (0/24)
- [ ] Phase 6: Modals (0/10)
- [ ] Phase 7: Dashboard (0/10)
- [ ] Phase 8: Trainings List (0/14)
- [ ] Phase 9: Create Training (0/8)
- [ ] Phase 10: Editor Core (0/22)
- [ ] Phase 11: Task Editors (0/22)
- [ ] Phase 12: Workflow (0/12)
- [ ] Phase 13: AI Generation (0/24)
- [ ] Phase 14: Knowledge Base (0/12)
- [ ] Phase 15: Profile/Settings (0/12)
- [ ] Phase 16: Help/Analytics (0/8)
- [ ] Phase 17: Preview/Polish (0/10)
- [ ] Phase 18: Testing/Deploy (0/8)

**Completed: 0/207 tasks (0%)**

---

## Notes

- Tasks are designed to be completed in approximately 2-4 hours each
- Dependencies flow top-to-bottom (complete earlier phases before later ones)
- Some tasks within a phase can be parallelized
- UI components (Phases 4-6) should be built before screens that use them
- Database and auth must be complete before any data-fetching features
