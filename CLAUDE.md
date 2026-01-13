# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Training Content Authoring System - an AI-assisted employee training content authoring platform. Currently in Phase 1 prototype stage with a working React UI and comprehensive specifications for backend development.

## Build & Development Commands

```bash
# All commands run from training-ui/ directory
cd training-ui

npm start          # Start dev server at http://localhost:3000
npm run build      # Production build
npm test           # Run Jest test suite
```

## Architecture

### Current State
- **Frontend only**: React 19 + TypeScript single-page application
- **Single file**: All UI logic in `training-ui/src/App.tsx` (~2,500 lines)
- **No backend yet**: Mock data, local state only
- **No database yet**: Planned PostgreSQL via Supabase

### Planned Stack (from TASK_LIST.md)
- Next.js 14 with App Router
- Supabase (PostgreSQL, Auth, Storage)
- Llama API for AI features

### Content Hierarchy
```
Training (top-level container)
└── Module (major section)
    └── Sticky/Topic (learning topic)
        └── Task (video | document | assessment)
```

### Workflow States
`draft` → `in_review` → `approved` → `published` → `archived`

### Screen Navigation
The app uses screen-based routing via `currentScreen` state:
- `DashboardScreen` - Overview with stats and recent trainings
- `TrainingsScreen` - Full library with filtering
- `TrainingEditorScreen` - Main editor for training hierarchy
- `AIGenerationScreen` - AI-powered content generator
- `KnowledgeBaseScreen` - Knowledge source management

## Key Files

| File | Purpose |
|------|---------|
| `training-ui/src/App.tsx` | Main application (all screens, state, components) |
| `TASK_LIST.md` | 207-task development roadmap across 18 phases |
| `docs/UI-UX-Specification.md` | Design system (colors, typography, spacing) |
| `docs/AI-Assisted-Input-System.md` | AI feature specifications and API designs |
| `docs/Training_Content_Authoring_System_PRD.pdf` | Product requirements |

## Design System

- **Mobile-first**: Base design at 375px width
- **Primary font**: DM Sans
- **Primary color**: Blue 500 (`#2563eb`)
- **AI accent**: Orange 500 (`#f97316`)
- **Spacing base**: 4px increments

## Development Notes

- TypeScript strict mode enabled
- ESLint via react-scripts (extends react-app)
- All styles currently embedded in App.tsx as CSS-in-JS
- State managed with React useState hooks (no external state library yet)
- Component extraction and code splitting planned for future phases
