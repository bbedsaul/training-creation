# AI-Assisted Input System - Design Specification

## Overview

The AI-Assisted Input System provides contextual AI suggestions for every text input field in the Training Content Authoring System. This enables authors to leverage AI assistance throughout the manual creation process, not just for full training generation.

---

## Core Concept

### AI Sparkle Button
Every text input (input fields, textareas, rich text editors) includes an **AI Sparkle Button** (✨) that triggers contextual AI suggestions based on:
- The field type (title, description, content, question, etc.)
- The current context (training topic, module context, existing content)
- User preferences (tone, length, style)

### Interaction Pattern
```
┌─────────────────────────────────────────────────┐
│ Module Title                                    │
├─────────────────────────────────────────────────┤
│ Getting Started with Git                    ✨  │
└─────────────────────────────────────────────────┘
                                              │
                                              ▼
                              ┌───────────────────────────┐
                              │ AI Suggestions            │
                              ├───────────────────────────┤
                              │ ○ Introduction to Git     │
                              │ ○ Git Fundamentals        │
                              │ ○ Getting Started Guide   │
                              │ ────────────────────────  │
                              │ [✨ Generate More]        │
                              │ [✎ Custom Prompt]        │
                              └───────────────────────────┘
```

---

## AI-Enabled Fields

### Training Level
| Field | AI Capability | Context Used |
|-------|--------------|--------------|
| Training Title | Generate titles | Topic/prompt, knowledge sources |
| Training Description | Generate descriptions | Title, knowledge sources |

### Module Level
| Field | AI Capability | Context Used |
|-------|--------------|--------------|
| Module Title | Generate titles | Training title, existing modules |
| Module Description | Generate descriptions | Training context, module title |

### Sticky/Topic Level
| Field | AI Capability | Context Used |
|-------|--------------|--------------|
| Sticky Title | Generate titles | Module context, existing stickies |
| Sticky Description | Generate descriptions | Module context, sticky title |

### Task Level - Content
| Field | AI Capability | Context Used |
|-------|--------------|--------------|
| Task Title | Generate titles | Sticky context, task type |
| Document Content | Generate full content, expand, rewrite, summarize | All parent context |
| Video Description | Generate descriptions | Task title, context |

### Task Level - Assessments
| Field | AI Capability | Context Used |
|-------|--------------|--------------|
| Question Prompt | Generate questions | Module/sticky content, learning objectives |
| Answer Options | Generate plausible options | Question, correct answer |
| Correct Answer | Suggest correct answers | Question, content context |
| Feedback Text | Generate feedback | Question, answer |

---

## Component Architecture

### 1. AIInputWrapper
Wraps any input component to add AI functionality.

```tsx
interface AIInputWrapperProps {
  fieldType: AIFieldType;
  context: AIContext;
  children: React.ReactNode;
  onSuggestionSelect: (text: string) => void;
}

type AIFieldType = 
  | 'training_title' | 'training_description'
  | 'module_title' | 'module_description'
  | 'sticky_title' | 'sticky_description'
  | 'task_title' | 'task_content'
  | 'question_prompt' | 'answer_option' | 'feedback';

interface AIContext {
  trainingTitle?: string;
  trainingDescription?: string;
  moduleTitle?: string;
  stickyTitle?: string;
  existingContent?: string;
  knowledgeSources?: string[];
  contentType?: string;
}
```

### 2. AISparkleButton
The trigger button for AI suggestions.

```tsx
interface AISparkleButtonProps {
  onClick: () => void;
  isLoading: boolean;
  size?: 'sm' | 'md';
  position?: 'inside' | 'outside';
}
```

### 3. AISuggestionsPopover
Displays AI-generated suggestions.

```tsx
interface AISuggestionsPopoverProps {
  isOpen: boolean;
  suggestions: string[];
  isLoading: boolean;
  onSelect: (suggestion: string) => void;
  onGenerateMore: () => void;
  onCustomPrompt: () => void;
  onClose: () => void;
}
```

### 4. AICustomPromptModal
Allows users to provide custom instructions.

```tsx
interface AICustomPromptModalProps {
  isOpen: boolean;
  fieldType: AIFieldType;
  currentValue: string;
  onGenerate: (prompt: string) => void;
  onClose: () => void;
}
```

### 5. AIContentGenerator
Full content generation for rich text fields.

```tsx
interface AIContentGeneratorProps {
  isOpen: boolean;
  context: AIContext;
  existingContent?: string;
  onInsert: (content: string) => void;
  onReplace: (content: string) => void;
  onClose: () => void;
}

// Actions available:
// - Generate from scratch
// - Expand existing content
// - Rewrite/improve
// - Summarize
// - Change tone
// - Add examples
```

---

## UI Components

### AIInput (Text Input with AI)
```
┌─────────────────────────────────────────────────┐
│ Label                                           │
├─────────────────────────────────────────────────┤
│ [Input text here...]                        ✨  │
└─────────────────────────────────────────────────┘
```

### AITextarea (Textarea with AI)
```
┌─────────────────────────────────────────────────┐
│ Label                                           │
├─────────────────────────────────────────────────┤
│ [                                           ]   │
│ [  Textarea content...                      ]   │
│ [                                           ]   │
├─────────────────────────────────────────────────┤
│                                             ✨  │
└─────────────────────────────────────────────────┘
```

### AIRichTextEditor (Rich Text with AI Toolbar)
```
┌─────────────────────────────────────────────────┐
│ B  I  H  • ─  🔗  </>  │  ✨ AI Assist  ▼      │
├─────────────────────────────────────────────────┤
│                                                 │
│  Rich text content here...                      │
│                                                 │
│  [Selected text]                                │
│       │                                         │
│       ▼                                         │
│  ┌──────────────────┐                          │
│  │ ✨ Improve       │                          │
│  │ ✨ Expand        │                          │
│  │ ✨ Summarize     │                          │
│  │ ✨ Rewrite       │                          │
│  └──────────────────┘                          │
│                                                 │
└─────────────────────────────────────────────────┘
```

### AISuggestionsPopover
```
┌─────────────────────────────────────────────┐
│ ✨ AI Suggestions                        ✕  │
├─────────────────────────────────────────────┤
│                                             │
│  ○ Introduction to Version Control          │
│    Click to use this suggestion             │
│                                             │
│  ○ Understanding Git Basics                 │
│    Click to use this suggestion             │
│                                             │
│  ○ Getting Started with Git                 │
│    Click to use this suggestion             │
│                                             │
├─────────────────────────────────────────────┤
│  [✨ Generate More]  [✎ Custom Prompt]      │
└─────────────────────────────────────────────┘
```

### AICustomPromptModal
```
┌─────────────────────────────────────────────┐
│ Custom AI Prompt                         ✕  │
├─────────────────────────────────────────────┤
│                                             │
│  Current field: Module Title                │
│  Current value: "Git Basics"                │
│                                             │
│  ┌─────────────────────────────────────┐   │
│  │ Make it more engaging and add       │   │
│  │ "beginner" to indicate skill level  │   │
│  └─────────────────────────────────────┘   │
│                                             │
│  Quick actions:                             │
│  [More formal] [More casual] [Shorter]      │
│  [More descriptive] [Add numbers]           │
│                                             │
├─────────────────────────────────────────────┤
│        [Cancel]        [✨ Generate]        │
└─────────────────────────────────────────────┘
```

### AIContentAssistPanel (for rich text)
```
┌─────────────────────────────────────────────┐
│ ✨ AI Content Assistant                  ✕  │
├─────────────────────────────────────────────┤
│                                             │
│  What would you like to do?                 │
│                                             │
│  ┌─────────────────────────────────────┐   │
│  │ 📝 Generate Content                 │   │
│  │ Create new content from scratch     │   │
│  └─────────────────────────────────────┘   │
│                                             │
│  ┌─────────────────────────────────────┐   │
│  │ ➕ Expand Content                   │   │
│  │ Add more detail to existing text    │   │
│  └─────────────────────────────────────┘   │
│                                             │
│  ┌─────────────────────────────────────┐   │
│  │ ✏️ Rewrite & Improve                │   │
│  │ Enhance clarity and quality         │   │
│  └─────────────────────────────────────┘   │
│                                             │
│  ┌─────────────────────────────────────┐   │
│  │ 📋 Summarize                        │   │
│  │ Create a concise summary            │   │
│  └─────────────────────────────────────┘   │
│                                             │
│  ┌─────────────────────────────────────┐   │
│  │ ❓ Generate Questions               │   │
│  │ Create review questions from content│   │
│  └─────────────────────────────────────┘   │
│                                             │
└─────────────────────────────────────────────┘
```

---

## Assessment AI Features

### Question Generation
```
┌─────────────────────────────────────────────┐
│ ✨ Generate Questions                    ✕  │
├─────────────────────────────────────────────┤
│                                             │
│  Based on: "Getting Started with Git"       │
│                                             │
│  Question Types:                            │
│  [✓] Multiple Choice  [✓] True/False        │
│  [ ] Fill in Blank    [ ] Matching          │
│                                             │
│  Number of questions: [5 ▼]                 │
│                                             │
│  Difficulty:                                │
│  ○ Easy  ● Medium  ○ Hard                   │
│                                             │
├─────────────────────────────────────────────┤
│        [Cancel]        [✨ Generate]        │
└─────────────────────────────────────────────┘
```

### Answer Option Generation
```
┌─────────────────────────────────────────────┐
│ Question: What is the primary purpose of    │
│ version control?                            │
├─────────────────────────────────────────────┤
│ Correct Answer:                             │
│ [Track changes and enable collaboration] ✨ │
├─────────────────────────────────────────────┤
│ Incorrect Options:              [✨ Generate]│
│ ┌─────────────────────────────────────────┐ │
│ │ ○ To make code run faster               │ │
│ │ ○ To compress project files             │ │
│ │ ○ To encrypt source code            [✕] │ │
│ │ [+ Add option]                          │ │
│ └─────────────────────────────────────────┘ │
└─────────────────────────────────────────────┘
```

---

## API Design

### Suggestion Endpoint
```
POST /api/ai/suggest
{
  "fieldType": "module_title",
  "context": {
    "trainingTitle": "GitHub Fundamentals",
    "trainingDescription": "Learn Git and GitHub",
    "existingModules": ["Introduction", "Basic Commands"],
    "knowledgeSources": ["source-id-1", "source-id-2"]
  },
  "currentValue": "",
  "count": 3
}

Response:
{
  "suggestions": [
    "Working with Branches",
    "Collaboration & Pull Requests", 
    "Advanced Git Techniques"
  ]
}
```

### Content Generation Endpoint
```
POST /api/ai/generate-content
{
  "action": "generate" | "expand" | "rewrite" | "summarize",
  "context": {
    "trainingTitle": "GitHub Fundamentals",
    "moduleTitle": "Basic Commands",
    "stickyTitle": "Git Clone",
    "existingContent": "..."
  },
  "customPrompt": "Add practical examples",
  "tone": "professional" | "casual" | "academic",
  "length": "short" | "medium" | "long"
}

Response:
{
  "content": "Generated content here...",
  "wordCount": 250
}
```

### Question Generation Endpoint
```
POST /api/ai/generate-questions
{
  "context": {
    "moduleTitle": "Basic Git Commands",
    "stickyTitle": "Git Clone",
    "content": "Content to base questions on..."
  },
  "questionTypes": ["multiple_choice", "true_false"],
  "count": 5,
  "difficulty": "medium"
}

Response:
{
  "questions": [
    {
      "type": "multiple_choice",
      "prompt": "What command creates a local copy of a repository?",
      "options": ["git clone", "git copy", "git download", "git pull"],
      "correctAnswer": "git clone",
      "feedback": "git clone creates a complete copy of a repository."
    }
  ]
}
```

---

## User Preferences

### AI Settings (stored per user)
```typescript
interface AIPreferences {
  // Generation settings
  defaultTone: 'professional' | 'casual' | 'academic';
  defaultLength: 'concise' | 'balanced' | 'detailed';
  includeExamples: boolean;
  
  // UI settings
  showAIButtons: boolean;  // Toggle all AI buttons
  autoShowSuggestions: boolean;  // Show suggestions on focus
  suggestionCount: number;  // 3-5 suggestions
  
  // Content settings
  useKnowledgeBase: boolean;  // Include KB in context
  preferredLanguage: string;
}
```

---

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl/Cmd + J` | Open AI suggestions for focused field |
| `Ctrl/Cmd + Shift + J` | Open custom prompt modal |
| `Tab` | Select first/next suggestion |
| `Enter` | Apply selected suggestion |
| `Escape` | Close suggestions popover |

---

## Visual Indicators

### AI Button States
- **Default**: Gray sparkle icon
- **Hover**: Blue sparkle with subtle glow
- **Loading**: Animated spinning sparkle
- **Has Suggestions**: Blue dot indicator

### Suggestion States
- **Loading**: Skeleton placeholders with shimmer
- **Empty**: "No suggestions available" with retry option
- **Error**: Error message with retry button

---

## Context Building

The AI system builds context hierarchically:

```
Training Context
├── Training Title
├── Training Description
├── Knowledge Sources (if enabled)
│
└── Module Context
    ├── Module Title
    ├── Module Description
    ├── Sibling Modules (for uniqueness)
    │
    └── Sticky Context
        ├── Sticky Title
        ├── Sticky Description
        ├── Sibling Stickies
        │
        └── Task Context
            ├── Task Title
            ├── Task Type
            ├── Task Content
            └── Sibling Tasks
```

This context flows to the AI for more relevant suggestions.

---

## Performance Considerations

1. **Debounced Requests**: AI requests debounced by 300ms
2. **Caching**: Cache suggestions for identical contexts (5 min TTL)
3. **Lazy Loading**: Load AI components only when needed
4. **Streaming**: Stream long content generation responses
5. **Rate Limiting**: Max 30 AI requests per minute per user

---

## Accessibility

1. **Keyboard Navigation**: Full keyboard support for AI features
2. **Screen Reader**: Announce suggestions and loading states
3. **Focus Management**: Return focus after popover closes
4. **ARIA Labels**: Proper labels for AI buttons and regions
