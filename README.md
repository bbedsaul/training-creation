# Training Content Authoring System

A comprehensive employee training content authoring platform with AI-assisted content generation.

## Overview

This repository contains the design documentation and UI prototypes for a Training Content Authoring System. The system enables authors to create, manage, and publish employee training content with AI assistance.

## Documentation

All project documentation is located in the `/docs` folder:

| Document | Description |
|----------|-------------|
| [Training_Content_Authoring_System_PRD.pdf](docs/Training_Content_Authoring_System_PRD.pdf) | Product Requirements Document with complete specifications |
| [UI-UX-Specification.md](docs/UI-UX-Specification.md) | Design system, components, and UI guidelines |
| [wireframes.html](docs/wireframes.html) | Visual wireframes and user flow diagrams |
| [training-ui-complete.jsx](docs/training-ui-complete.jsx) | Interactive React prototype |
| [user-flow-diagram.mermaid](docs/user-flow-diagram.mermaid) | Application flow diagrams |

## Key Features

### Content Structure
- **Trainings** - Top-level containers for learning content
- **Modules** - Major sections within a training
- **Stickies (Topics)** - Individual learning topics
- **Tasks** - Specific learning activities (videos, documents, assessments)

### Task Types (Phase 1)
- **Content Tasks**: Video, Document, Audio, Embedded content
- **Assessment Tasks**: Multiple choice, Multi-select, True/False, Fill-in-blank, Matching, Ordering

### AI-Assisted Authoring
- Generate complete training structures from natural language prompts
- Leverage knowledge base sources (documents, URLs, text snippets)
- Review, accept, edit, or regenerate AI-generated content

### Workflow Management
- Draft → In Review → Approved → Published workflow
- Version history with restore capability
- Collaboration with role-based permissions

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | TypeScript, React, Next.js |
| Backend | Next.js API Routes |
| Database | PostgreSQL (Supabase) |
| Auth | Supabase Auth (OAuth + JWT) |
| Storage | Supabase Storage |
| AI | Llama API |
| Hosting | Hostinger |

## Getting Started

### View the Wireframes
Open `docs/wireframes.html` in a browser to see the visual mockups.

### Run the React Prototype
The `docs/training-ui-complete.jsx` file is a complete React component. To run it:

1. Create a new React project:
```bash
npx create-react-app training-ui --template typescript
cd training-ui
```

2. Copy the JSX file content into `src/App.tsx`

3. Start the development server:
```bash
npm start
```

## Project Structure

```
training-creation/
├── README.md
├── docs/
│   ├── Training_Content_Authoring_System_PRD.pdf
│   ├── UI-UX-Specification.md
│   ├── wireframes.html
│   ├── training-ui-complete.jsx
│   └── user-flow-diagram.mermaid
└── src/                    # (Future: Application source code)
```

## Design Principles

- **Mobile-First**: All interfaces designed for 375px width first
- **Accessibility**: WCAG 2.1 AA compliance
- **Progressive Disclosure**: Complex features revealed as needed
- **Consistent Patterns**: Unified design language throughout

## Phase Scope

### Phase 1 (Current)
- Complete authoring system
- AI content generation
- Knowledge base management
- Workflow and collaboration
- Version control

### Phase 2 (Future)
- Learner delivery application
- Assignment and enrollment
- Progress tracking and reporting
- Advanced interactive tasks

## License

Proprietary - All rights reserved

## Contact

For questions about this project, please contact the development team.
