# Training Content Authoring System
## UI/UX Design Specification

**Version:** 1.0  
**Date:** January 10, 2026  
**Design Philosophy:** Mobile-First, Clean, Professional

---

## 1. Design System

### 1.1 Color Palette

#### Primary Colors
| Name | Hex | Usage |
|------|-----|-------|
| Navy 900 | `#0f172a` | Headers, primary text |
| Navy 800 | `#1e293b` | Secondary headers |
| Blue 500 | `#2563eb` | Primary actions, links |
| Blue 400 | `#60a5fa` | Hover states |

#### Accent Colors
| Name | Hex | Usage |
|------|-----|-------|
| Orange 500 | `#f97316` | AI features, CTAs |
| Orange 400 | `#fb923c` | Hover states |

#### Status Colors
| Status | Color | Hex |
|--------|-------|-----|
| Draft | Gray | `#6b7280` |
| In Review | Amber | `#f59e0b` |
| Approved | Green | `#10b981` |
| Published | Blue | `#2563eb` |
| Archived | Light Gray | `#9ca3af` |

#### Neutral Colors
| Name | Hex | Usage |
|------|-----|-------|
| Gray 950 | `#0a0a0b` | Darkest text |
| Gray 700 | `#404040` | Body text |
| Gray 400 | `#a3a3a3` | Muted text |
| Gray 200 | `#e5e5e5` | Borders |
| Gray 100 | `#f5f5f5` | Backgrounds |
| Gray 50 | `#fafafa` | Card backgrounds |

### 1.2 Typography

#### Font Family
- **Primary:** DM Sans (Google Fonts)
- **Fallback:** -apple-system, BlinkMacSystemFont, sans-serif
- **Monospace:** JetBrains Mono (for code)

#### Type Scale
| Element | Size | Weight | Line Height |
|---------|------|--------|-------------|
| H1 (Page Title) | 24px | 700 | 1.2 |
| H2 (Section) | 20px | 700 | 1.3 |
| H3 (Card Title) | 16px | 700 | 1.4 |
| Body | 14px | 400 | 1.5 |
| Small | 12px | 400 | 1.4 |
| Caption | 11px | 500 | 1.3 |

### 1.3 Spacing System

Base unit: 4px

| Name | Value | Usage |
|------|-------|-------|
| xs | 4px | Icon gaps |
| sm | 8px | Tight spacing |
| md | 12px | Default gaps |
| lg | 16px | Section padding |
| xl | 24px | Large sections |
| 2xl | 32px | Page sections |

### 1.4 Border Radius

| Name | Value | Usage |
|------|-------|-------|
| sm | 6px | Buttons, inputs |
| md | 12px | Cards |
| lg | 16px | Modals, sheets |
| xl | 20px | Large containers |
| full | 9999px | Pills, avatars |

### 1.5 Shadows

```css
/* Subtle */
box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);

/* Card */
box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);

/* Elevated */
box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);

/* Primary Button */
box-shadow: 0 4px 14px rgba(37, 99, 235, 0.35);

/* Accent Button */
box-shadow: 0 4px 14px rgba(249, 115, 22, 0.35);
```

---

## 2. Component Library

### 2.1 Buttons

#### Primary Button
```
Background: linear-gradient(135deg, #2563eb, #1d4ed8)
Text: White, 15px, 600 weight
Padding: 14px 20px
Border-radius: 14px
Shadow: 0 4px 14px rgba(37, 99, 235, 0.35)
Active: scale(0.98)
```

#### Secondary Button
```
Background: White
Border: 2px solid #e2e8f0
Text: #475569, 15px, 600 weight
Padding: 14px 20px
Border-radius: 12px
Active: background #f8fafc
```

#### Accent Button (AI Actions)
```
Background: linear-gradient(135deg, #f97316, #ea580c)
Text: White
Shadow: 0 4px 14px rgba(249, 115, 22, 0.35)
```

#### Icon Button
```
Size: 40x40px
Background: rgba(255, 255, 255, 0.1)
Border-radius: 10px
Active: scale(0.95)
```

#### Chip/Tag Button
```
Padding: 8px 14px
Background: White
Border: 1px solid #e2e8f0
Border-radius: 20px
Font: 13px, 500 weight
```

### 2.2 Form Elements

#### Text Input
```
Padding: 14px
Border: 2px solid #e2e8f0
Border-radius: 12px
Font: 15px
Focus: border-color #2563eb
```

#### Textarea
```
Same as text input
Resize: none
Min-height: 120px
```

#### Select
```
Same as text input
Appearance: none
Custom arrow icon
```

#### Checkbox/Radio
```
Size: 20x20px
Border: 2px solid #cbd5e1
Border-radius: 4px (checkbox) / 50% (radio)
Checked: background #2563eb
```

### 2.3 Cards

#### Training Card
```
Background: White
Border: 1px solid #e2e8f0
Border-radius: 16px
Padding: 16px
Shadow: 0 2px 8px rgba(0, 0, 0, 0.04)
Active: scale(0.99), shadow increase
```

#### Stat Card
```
Background: White
Border-radius: 16px
Padding: 16px
Display: flex, align-items center
Icon container: 44x44px, colored background
```

### 2.4 Status Badge
```
Padding: 4px 10px
Border-radius: 20px
Font: 11px, 600 weight, uppercase
Letter-spacing: 0.5px
```

### 2.5 Navigation

#### Mobile Header
```
Height: 56px
Background: linear-gradient(135deg, #0f172a, #1e293b)
Shadow: 0 4px 20px rgba(0, 0, 0, 0.15)
Position: sticky top
```

#### Bottom Navigation
```
Height: auto (with safe area)
Background: White
Border-top: 1px solid #e2e8f0
Shadow: 0 -4px 20px rgba(0, 0, 0, 0.08)
Position: fixed bottom
Items: 5, evenly distributed
```

---

## 3. Screen Specifications

### 3.1 Dashboard

#### Layout
- Stats grid: 2x2 on mobile, 4x1 on tablet+
- Quick actions: 2 buttons side by side
- Recent trainings: Vertical stack

#### Components
- 4 stat cards (Trainings, In Review, Published, KB Sources)
- 2 action buttons (New Training, AI Generate)
- Training cards list

#### Interactions
- Tap stat card → Navigate to filtered list
- Tap training card → Open editor
- Pull to refresh

### 3.2 Trainings List

#### Layout
- Search bar at top
- Filter chips below search
- Training cards in list/grid

#### Filters
- All, Draft, In Review, Approved, Published, Archived
- Sort by: Recent, Name, Status

#### Empty State
- Illustration
- "No trainings yet"
- CTA to create first training

### 3.3 Training Editor

#### Layout (Mobile)
- Header with title input
- Status badge + version
- Action chips (horizontal scroll)
- Module tree (collapsible)

#### Module Tree Structure
```
Module (tap to expand)
├── Sticky/Topic (tap to expand)
│   ├── Task 1
│   ├── Task 2
│   └── + Add Task
└── + Add Topic
```

#### Drag & Drop
- Handle on left side
- Visual feedback during drag
- Drop zones highlighted

### 3.4 Task Editor - Content

#### Video Task
- URL input
- Platform detection (YouTube, Vimeo)
- Embedded preview
- Fallback thumbnail

#### Document Task
- Rich text editor toolbar
- Headings, lists, bold, italic
- Link insertion
- Image upload/paste
- Code blocks

#### Audio Task
- URL input
- Waveform preview (if available)
- Duration display

### 3.5 Task Editor - Assessment

#### Settings Panel
- Passing score (number input with %)
- Retry limit (dropdown: Unlimited, 1, 3, 5)
- Weighted scoring toggle

#### Question Type Palette
- 6 types as tappable chips
- Icons for each type
- Tap to add question

#### Question Card
- Question number badge
- Type label
- Points display
- Prompt text
- Edit/Delete actions

#### Question Editor (Modal/Sheet)
- Type-specific form
- Options builder
- Correct answer selector
- Points input
- Weight input (if enabled)

### 3.6 AI Generator (Full Training)

#### Input Phase
- Large textarea for prompt
- Character count
- Knowledge source selector (multi-select)
- Generate button (prominent)

#### Generation Phase
- Progress indicator
- Streaming text preview
- Cancel option

#### Review Phase
- Generated title (editable)
- Module cards with:
  - Accept/Edit/Regenerate buttons
  - Sticky preview
  - Task count
- Accept All button
- Start Over button

### 3.7 AI-Assisted Inputs (Inline AI)

Every text input field includes AI assistance via a sparkle button (✨).

#### AI Input Component
```
┌─────────────────────────────────────────────────┐
│ Field Label                                     │
├─────────────────────────────────────────────────┤
│ [Input text here...]                        ✨  │
└─────────────────────────────────────────────────┘
```

#### AI Textarea Component
```
┌─────────────────────────────────────────────────┐
│ Field Label                                     │
├─────────────────────────────────────────────────┤
│ [                                           ]   │
│ [  Textarea content...                      ]   │
│ [                                           ]   │
├─────────────────────────────────────────────────┤
│                                             ✨  │
└─────────────────────────────────────────────────┘
```

#### AI Sparkle Button
```
Default: #94a3b8 (gray)
Hover: #f97316 (orange) with glow
Loading: Spinning animation
Size: 20x20px (inside input), 32x32px (outside)
```

#### AI Suggestions Popover
```
┌─────────────────────────────────────────────┐
│ ✨ AI Suggestions                        ✕  │
├─────────────────────────────────────────────┤
│  ○ Suggestion 1                             │
│  ○ Suggestion 2                             │
│  ○ Suggestion 3                             │
├─────────────────────────────────────────────┤
│  [✨ More]  [✎ Custom Prompt]               │
└─────────────────────────────────────────────┘

Width: 280px (mobile), 320px (tablet+)
Background: White
Shadow: 0 8px 24px rgba(0, 0, 0, 0.15)
Border-radius: 12px
Position: Below or above input (auto)
```

#### AI-Enabled Fields
| Location | Field | AI Capability |
|----------|-------|---------------|
| Training | Title | Generate titles from topic/description |
| Training | Description | Generate descriptions |
| Module | Title | Generate based on training context |
| Module | Description | Generate from title + context |
| Sticky | Title | Generate based on module context |
| Sticky | Description | Generate from context |
| Task | Title | Generate based on sticky + type |
| Task | Document Content | Generate, expand, rewrite, summarize |
| Assessment | Question Prompt | Generate questions from content |
| Assessment | Answer Options | Generate plausible distractors |
| Assessment | Feedback | Generate feedback text |

#### AI Rich Text Toolbar
```
┌─────────────────────────────────────────────────┐
│ B  I  H  • ─  🔗  </>  │  ✨ AI Assist  ▼      │
└─────────────────────────────────────────────────┘
                              │
                              ▼
                    ┌──────────────────────┐
                    │ 📝 Generate Content  │
                    │ ➕ Expand Selection  │
                    │ ✏️ Rewrite & Improve │
                    │ 📋 Summarize         │
                    │ ❓ Generate Questions│
                    └──────────────────────┘
```

#### AI Custom Prompt Modal
```
┌─────────────────────────────────────────────┐
│ Custom AI Prompt                         ✕  │
├─────────────────────────────────────────────┤
│  Field: Module Title                        │
│  Current: "Git Basics"                      │
│                                             │
│  ┌─────────────────────────────────────┐   │
│  │ [Custom instructions...]            │   │
│  └─────────────────────────────────────┘   │
│                                             │
│  Quick actions:                             │
│  [Formal] [Casual] [Shorter] [Detailed]     │
│                                             │
├─────────────────────────────────────────────┤
│        [Cancel]        [✨ Generate]        │
└─────────────────────────────────────────────┘
```

#### Assessment Question Generator
```
┌─────────────────────────────────────────────┐
│ ✨ Generate Questions                    ✕  │
├─────────────────────────────────────────────┤
│  Based on: "Getting Started with Git"       │
│                                             │
│  Question Types:                            │
│  [✓] Multiple Choice  [✓] True/False        │
│  [ ] Fill in Blank    [ ] Matching          │
│                                             │
│  Number: [5 ▼]   Difficulty: [Medium ▼]     │
│                                             │
├─────────────────────────────────────────────┤
│        [Cancel]        [✨ Generate]        │
└─────────────────────────────────────────────┘
```

#### AI Loading States
- Sparkle button: Spinning animation
- Suggestions: 3 skeleton lines with shimmer
- Content: Streaming text with cursor
- Progress: "Generating..." with dots animation

#### AI Keyboard Shortcuts
| Shortcut | Action |
|----------|--------|
| Ctrl/Cmd + J | Open AI suggestions |
| Ctrl/Cmd + Shift + J | Custom prompt |
| Tab | Navigate suggestions |
| Enter | Accept suggestion |
| Escape | Close popover |

### 3.8 Knowledge Base

#### Source List
- Icon based on type
- Name and metadata
- Options menu (edit, delete, preview)

#### Add Source
- Type selection (Document, URL, Text)
- Type-specific form
- Upload progress (for files)
- Extraction status

---

## 4. User Flows

### 4.1 Create Training Manually (with AI Assist)

```
Dashboard
  → Tap "New Training"
  → Enter title (or tap ✨ for AI suggestions)
  → Enter description (or tap ✨ for AI)
  → Add Module
    → Enter module title (or tap ✨)
    → Enter module description (or tap ✨)
  → Add Sticky to Module
    → Enter sticky title (or tap ✨)
  → Add Task to Sticky
    → Choose task type
    → For Document: Use AI to generate/expand content
    → For Assessment: Use AI to generate questions
  → Repeat for all content
  → Submit for Review (or Publish)
```

### 4.2 Create Training with Full AI Generation

```
Dashboard
  → Tap "AI Generate"
  → Enter descriptive prompt
  → Select knowledge sources (optional)
  → Tap Generate
  → Wait for generation
  → Review each module
  → Accept/Edit/Regenerate items
  → Tap "Accept All & Create"
  → Fine-tune in editor (use ✨ for refinements)
  → Submit for Review
```

### 4.3 Use AI Suggestions for Any Field

```
Any Input Field
  → Tap ✨ sparkle button
  → View 3 AI suggestions
  → Tap suggestion to use it
    OR
  → Tap "Generate More" for more options
    OR
  → Tap "Custom Prompt" for specific instructions
  → Enter custom requirements
  → Generate and select
```

### 4.4 Generate Assessment Questions with AI

```
Assessment Editor
  → Add Task (Assessment type)
  → Tap "✨ Generate Questions" button
  → Select question types (Multiple Choice, True/False, etc.)
  → Set number of questions
  → Set difficulty level
  → Tap Generate
  → Review generated questions
  → Accept, edit, or regenerate each
  → Adjust points and order
  → Save assessment
```

### 4.5 AI Content Assistance (Rich Text)

```
Document Task Editor
  → Open rich text editor
  → Tap "✨ AI Assist" in toolbar
  → Choose action:
    → Generate Content: Creates new content
    → Expand: Adds detail to existing text
    → Rewrite: Improves clarity and quality
    → Summarize: Creates concise version
    → Generate Questions: Creates review questions
  → Review generated content
  → Insert or Replace existing content
```

### 4.6 Edit Existing Training

```
Trainings List
  → Tap training card
  → Editor opens
  → Make changes (use ✨ for AI help on any field)
  → Changes auto-save (or manual save)
  → View version history if needed
  → Submit for Review when ready
```

### 4.7 Publishing Workflow

```
Editor (Draft)
  → Tap "Submit for Review"
  → Status changes to "In Review"
  → Reviewer receives notification
  → Reviewer: Approve or Reject
  → If Rejected: Author revises
  → If Approved: Author can Publish
  → Tap "Publish"
  → New version created
  → Status: Published
```

### 4.8 Clone Training

```
Trainings List
  → Tap training options (...)
  → Select "Clone"
  → Enter new title
  → Clone created as Draft
  → Navigate to editor
```

---

## 5. Responsive Breakpoints

| Breakpoint | Width | Layout Changes |
|------------|-------|----------------|
| Mobile | < 768px | Single column, bottom nav |
| Tablet | 768px - 1023px | 2-column grids, bottom nav |
| Desktop | ≥ 1024px | 3-column grids, side nav |

### Mobile (Default)
- Bottom navigation
- Full-width cards
- Sheet modals from bottom
- Hamburger menu for secondary nav

### Tablet
- Bottom navigation persists
- 2-column training grid
- Side-by-side editor panels
- Larger touch targets

### Desktop
- Side navigation replaces bottom
- 3-column training grid
- Editor with collapsible panels
- Keyboard shortcuts enabled

---

## 6. Micro-interactions

### 6.1 Animations

#### Page Transitions
```css
animation: fadeIn 0.3s ease;

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
```

#### Button Press
```css
transition: transform 0.1s;
active: transform: scale(0.98);
```

#### Expand/Collapse
```css
transition: height 0.2s ease, opacity 0.2s ease;
```

#### Loading Spinner
```css
animation: spin 0.8s linear infinite;

@keyframes spin {
  to { transform: rotate(360deg); }
}
```

### 6.2 Feedback

#### Success
- Green checkmark animation
- Toast notification
- Haptic feedback (mobile)

#### Error
- Red shake animation
- Error message below input
- Toast for general errors

#### Progress
- Skeleton loading states
- Progress bars for uploads
- Streaming text for AI generation

---

## 7. Accessibility

### 7.1 WCAG 2.1 AA Compliance

#### Color Contrast
- Normal text: minimum 4.5:1
- Large text: minimum 3:1
- UI components: minimum 3:1

#### Keyboard Navigation
- All interactive elements focusable
- Visible focus indicators
- Logical tab order
- Escape to close modals

#### Screen Readers
- Semantic HTML structure
- ARIA labels on icons
- Live regions for updates
- Skip links for navigation

### 7.2 Touch Targets
- Minimum size: 44x44px
- Adequate spacing between targets
- Edge targets extend to screen edge

---

## 8. Performance Considerations

### 8.1 Loading Strategy
- Critical CSS inline
- Lazy load images
- Skeleton states for lists
- Optimistic updates

### 8.2 Caching
- Service worker for offline
- Cache knowledge base content
- Local draft auto-save

### 8.3 Bundle Size
- Code splitting by route
- Dynamic imports for editors
- Tree shaking unused code

---

## 9. Dark Mode (Future)

### Color Mapping
| Light | Dark |
|-------|------|
| #fafafa | #0a0a0b |
| #f5f5f5 | #171717 |
| #e5e5e5 | #262626 |
| #0f172a | #f8fafc |
| White | #1e293b |

### Implementation
- CSS custom properties
- System preference detection
- Manual toggle in settings
- Persist preference

---

## 10. Appendix

### 10.1 Icon Set
Using Lucide Icons (MIT License)
- Consistent 24x24 size
- 2px stroke weight
- Round line caps

### 10.2 Illustrations
- Empty states
- Error pages
- Onboarding screens
- AI generation states

### 10.3 Asset Requirements
- App icon: 1024x1024 (iOS), 512x512 (Android/Web)
- Favicon: 32x32, 16x16
- OG image: 1200x630
- Touch icon: 180x180
