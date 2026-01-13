import React, { useState, useEffect } from 'react';

// Type Definitions
type Status = 'draft' | 'in_review' | 'approved' | 'published' | 'archived';

interface Task {
  id: number;
  title: string;
  type: 'video' | 'document' | 'assessment';
  completed: boolean;
}

interface Sticky {
  id: number;
  title: string;
  tasks: Task[];
}

interface Module {
  id: number;
  title: string;
  stickies: Sticky[];
}

interface Training {
  id: number;
  title: string;
  description: string;
  status: Status;
  version: number;
  updatedAt: string;
  modules: number;
  progress: number;
}

interface GeneratedModule {
  title: string;
  status: string;
  stickies: { title: string; tasks: number }[];
}

interface GeneratedContent {
  title: string;
  modules: GeneratedModule[];
}

interface KnowledgeSource {
  id: number;
  name: string;
  type: 'url' | 'document' | 'text';
  icon: string;
  url?: string;
  addedAt?: string;
  size?: string;
}

interface Question {
  id: number;
  type: string;
  prompt: string;
  points: number;
}

// Design System Constants
const colors = {
  // Primary palette - Deep ocean blues with coral accents
  primary: {
    900: '#0a1628',
    800: '#0f2847',
    700: '#143a66',
    600: '#1a4d85',
    500: '#2563eb',
    400: '#60a5fa',
    300: '#93c5fd',
  },
  // Accent - Warm coral for CTAs and highlights
  accent: {
    500: '#f97316',
    400: '#fb923c',
    300: '#fdba74',
  },
  // Success/Progress
  success: {
    500: '#10b981',
    400: '#34d399',
  },
  // Neutrals
  neutral: {
    950: '#0a0a0b',
    900: '#171717',
    800: '#262626',
    700: '#404040',
    600: '#525252',
    500: '#737373',
    400: '#a3a3a3',
    300: '#d4d4d4',
    200: '#e5e5e5',
    100: '#f5f5f5',
    50: '#fafafa',
  },
  // Status colors
  status: {
    draft: '#6b7280',
    inReview: '#f59e0b',
    approved: '#10b981',
    published: '#2563eb',
    archived: '#9ca3af',
  }
};

// ============================================
// COMPONENT: Navigation Header
// ============================================
interface MobileHeaderProps {
  title: string;
  onMenuClick: () => void;
  onBack: () => void;
  showBack: boolean;
}

const MobileHeader = ({ title, onMenuClick, onBack, showBack }: MobileHeaderProps) => (
  <header className="mobile-header">
    <div className="header-left">
      {showBack ? (
        <button className="icon-btn" onClick={onBack}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 18l-6-6 6-6"/>
          </svg>
        </button>
      ) : (
        <button className="icon-btn" onClick={onMenuClick}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 12h18M3 6h18M3 18h18"/>
          </svg>
        </button>
      )}
    </div>
    <h1 className="header-title">{title}</h1>
    <div className="header-right">
      <button className="icon-btn">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="3"/>
          <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z"/>
        </svg>
      </button>
    </div>
  </header>
);

// ============================================
// COMPONENT: Bottom Navigation (Mobile)
// ============================================
interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const BottomNav = ({ activeTab, onTabChange }: BottomNavProps) => {
  const tabs = [
    { id: 'dashboard', label: 'Home', icon: 'M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z' },
    { id: 'trainings', label: 'Trainings', icon: 'M4 19.5A2.5 2.5 0 016.5 17H20M4 19.5A2.5 2.5 0 014 17V5a2 2 0 012-2h14a2 2 0 012 2v12a2 2 0 01-2 2H6.5z' },
    { id: 'ai', label: 'AI Create', icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z' },
    { id: 'knowledge', label: 'Knowledge', icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10' },
    { id: 'profile', label: 'Profile', icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' },
  ];

  return (
    <nav className="bottom-nav">
      {tabs.map(tab => (
        <button 
          key={tab.id}
          className={`nav-item ${activeTab === tab.id ? 'active' : ''}`}
          onClick={() => onTabChange(tab.id)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d={tab.icon}/>
          </svg>
          <span>{tab.label}</span>
        </button>
      ))}
    </nav>
  );
};

// ============================================
// COMPONENT: Status Badge
// ============================================
interface StatusBadgeProps {
  status: Status;
}

const StatusBadge = ({ status }: StatusBadgeProps) => {
  const statusConfig: Record<Status, { label: string; color: string; bg: string }> = {
    draft: { label: 'Draft', color: '#6b7280', bg: '#f3f4f6' },
    in_review: { label: 'In Review', color: '#d97706', bg: '#fef3c7' },
    approved: { label: 'Approved', color: '#059669', bg: '#d1fae5' },
    published: { label: 'Published', color: '#2563eb', bg: '#dbeafe' },
    archived: { label: 'Archived', color: '#6b7280', bg: '#e5e7eb' },
  };
  
  const config = statusConfig[status] || statusConfig.draft;
  
  return (
    <span className="status-badge" style={{ backgroundColor: config.bg, color: config.color }}>
      {config.label}
    </span>
  );
};

// ============================================
// COMPONENT: Training Card
// ============================================
interface TrainingCardProps {
  training: Training;
  onClick: () => void;
}

const TrainingCard = ({ training, onClick }: TrainingCardProps) => (
  <div className="training-card" onClick={onClick}>
    <div className="card-header">
      <StatusBadge status={training.status} />
      <span className="card-version">v{training.version}</span>
    </div>
    <h3 className="card-title">{training.title}</h3>
    <p className="card-description">{training.description}</p>
    <div className="card-meta">
      <div className="meta-item">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
          <line x1="16" y1="2" x2="16" y2="6"/>
          <line x1="8" y1="2" x2="8" y2="6"/>
          <line x1="3" y1="10" x2="21" y2="10"/>
        </svg>
        <span>{training.updatedAt}</span>
      </div>
      <div className="meta-item">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
          <circle cx="9" cy="7" r="4"/>
          <path d="M23 21v-2a4 4 0 00-3-3.87"/>
          <path d="M16 3.13a4 4 0 010 7.75"/>
        </svg>
        <span>{training.modules} modules</span>
      </div>
    </div>
    <div className="card-progress">
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${training.progress}%` }}></div>
      </div>
      <span className="progress-text">{training.progress}% complete</span>
    </div>
  </div>
);

// ============================================
// COMPONENT: Dashboard Screen
// ============================================
interface DashboardScreenProps {
  onNavigate: (screen: string, id?: number) => void;
}

const DashboardScreen = ({ onNavigate }: DashboardScreenProps) => {
  const recentTrainings: Training[] = [
    { id: 1, title: 'New Employee Onboarding', description: 'Complete onboarding process for new hires', status: 'published' as Status, version: 2, updatedAt: 'Jan 8', modules: 5, progress: 100 },
    { id: 2, title: 'Data Security Essentials', description: 'Security best practices and compliance', status: 'in_review' as Status, version: 1, updatedAt: 'Jan 9', modules: 3, progress: 80 },
    { id: 3, title: 'GitHub Fundamentals', description: 'Introduction to version control with Git', status: 'draft' as Status, version: 1, updatedAt: 'Jan 10', modules: 4, progress: 45 },
  ];

  return (
    <div className="screen dashboard-screen">
      {/* Quick Stats */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#dbeafe' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2">
              <path d="M4 19.5A2.5 2.5 0 016.5 17H20"/>
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/>
            </svg>
          </div>
          <div className="stat-content">
            <span className="stat-value">12</span>
            <span className="stat-label">Trainings</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#fef3c7' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
          </div>
          <div className="stat-content">
            <span className="stat-value">3</span>
            <span className="stat-label">In Review</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#d1fae5' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2">
              <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
              <polyline points="22 4 12 14.01 9 11.01"/>
            </svg>
          </div>
          <div className="stat-content">
            <span className="stat-value">8</span>
            <span className="stat-label">Published</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#fce7f3' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#db2777" strokeWidth="2">
              <path d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/>
            </svg>
          </div>
          <div className="stat-content">
            <span className="stat-value">24</span>
            <span className="stat-label">KB Sources</span>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <section className="section">
        <h2 className="section-title">Quick Actions</h2>
        <div className="quick-actions">
          <button className="action-btn primary" onClick={() => onNavigate('create')}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="5" x2="12" y2="19"/>
              <line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            <span>New Training</span>
          </button>
          <button className="action-btn accent" onClick={() => onNavigate('ai-generate')}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
            </svg>
            <span>AI Generate</span>
          </button>
        </div>
      </section>

      {/* Recent Trainings */}
      <section className="section">
        <div className="section-header">
          <h2 className="section-title">Recent Trainings</h2>
          <button className="link-btn" onClick={() => onNavigate('trainings')}>View All</button>
        </div>
        <div className="trainings-list">
          {recentTrainings.map(training => (
            <TrainingCard 
              key={training.id} 
              training={training} 
              onClick={() => onNavigate('editor', training.id)}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

// ============================================
// COMPONENT: Trainings List Screen
// ============================================
interface TrainingsScreenProps {
  onNavigate: (screen: string, id?: number) => void;
}

const TrainingsScreen = ({ onNavigate }: TrainingsScreenProps) => {
  const allTrainings: Training[] = [
    { id: 1, title: 'New Employee Onboarding', description: 'Complete onboarding process for new hires', status: 'published' as Status, version: 2, updatedAt: 'Jan 8', modules: 5, progress: 100 },
    { id: 2, title: 'Data Security Essentials', description: 'Security best practices and compliance', status: 'in_review' as Status, version: 1, updatedAt: 'Jan 9', modules: 3, progress: 80 },
    { id: 3, title: 'GitHub Fundamentals', description: 'Introduction to version control with Git', status: 'draft' as Status, version: 1, updatedAt: 'Jan 10', modules: 4, progress: 45 },
    { id: 4, title: 'Customer Service Excellence', description: 'Best practices for customer interactions', status: 'published' as Status, version: 3, updatedAt: 'Jan 5', modules: 6, progress: 100 },
    { id: 5, title: 'Project Management Basics', description: 'Introduction to project management methodologies', status: 'approved' as Status, version: 1, updatedAt: 'Jan 7', modules: 4, progress: 0 },
  ];

  return (
    <div className="screen trainings-screen">
      <div className="trainings-list">
        {allTrainings.map(training => (
          <TrainingCard 
            key={training.id} 
            training={training} 
            onClick={() => onNavigate('editor', training.id)}
          />
        ))}
      </div>
    </div>
  );
};

// ============================================
// COMPONENT: Training Editor Screen
// ============================================
interface TrainingEditorScreenProps {
  trainingId: number | null;
  onBack: () => void;
}

const TrainingEditorScreen = ({ trainingId, onBack }: TrainingEditorScreenProps) => {
  const [expandedModules, setExpandedModules] = useState<number[]>([]);
  const [expandedStickies, setExpandedStickies] = useState<number[]>([]);
  const [nextModuleId, setNextModuleId] = useState<number>(1);
  const [nextStickyId, setNextStickyId] = useState<number>(1);
  const [nextTaskId, setNextTaskId] = useState<number>(1);

  // Initialize training data - use existing data if trainingId exists, otherwise start empty
  const getInitialTraining = (): { id: number | null; title: string; description: string; status: Status; modules: Module[] } => {
    if (trainingId === null) {
      return {
        id: null,
        title: '',
        description: '',
        status: 'draft' as Status,
        modules: []
      };
    }
    return {
      id: trainingId,
      title: 'GitHub Fundamentals',
      description: 'Introduction to version control with Git',
      status: 'draft' as Status,
      modules: [
        {
          id: 1,
          title: 'Getting Started with Git',
          stickies: [
            {
              id: 1,
              title: 'What is Version Control?',
              tasks: [
                { id: 1, title: 'Introduction Video', type: 'video' as const, completed: true },
                { id: 2, title: 'Key Concepts Document', type: 'document' as const, completed: true },
                { id: 3, title: 'Knowledge Check', type: 'assessment' as const, completed: false },
              ]
            },
            {
              id: 2,
              title: 'Installing Git',
              tasks: [
                { id: 4, title: 'Installation Guide', type: 'document' as const, completed: false },
                { id: 5, title: 'Setup Walkthrough', type: 'video' as const, completed: false },
              ]
            }
          ]
        },
        {
          id: 2,
          title: 'Basic Git Commands',
          stickies: [
            {
              id: 3,
              title: 'Clone, Add, Commit',
              tasks: [
                { id: 6, title: 'Command Reference', type: 'document' as const, completed: false },
                { id: 7, title: 'Hands-on Exercise', type: 'assessment' as const, completed: false },
              ]
            }
          ]
        },
        {
          id: 3,
          title: 'Working with Branches',
          stickies: []
        },
        {
          id: 4,
          title: 'Pull Requests & Collaboration',
          stickies: []
        }
      ]
    };
  };

  const [training, setTraining] = useState(getInitialTraining());

  // Update next IDs based on existing data
  useEffect(() => {
    if (training.modules.length > 0) {
      const maxModuleId = Math.max(...training.modules.map(m => m.id));
      setNextModuleId(maxModuleId + 1);
      
      const allStickyIds: number[] = [];
      const allTaskIds: number[] = [];
      training.modules.forEach(module => {
        module.stickies.forEach(sticky => {
          allStickyIds.push(sticky.id);
          sticky.tasks.forEach(task => allTaskIds.push(task.id));
        });
      });
      
      if (allStickyIds.length > 0) {
        setNextStickyId(Math.max(...allStickyIds) + 1);
      }
      if (allTaskIds.length > 0) {
        setNextTaskId(Math.max(...allTaskIds) + 1);
      }
    }
  }, []);

  const addModule = () => {
    const newModule: Module = {
      id: nextModuleId,
      title: 'New Module',
      stickies: []
    };
    setTraining(prev => ({
      ...prev,
      modules: [...prev.modules, newModule]
    }));
    setNextModuleId(prev => prev + 1);
    setExpandedModules(prev => [...prev, newModule.id]);
  };

  const addSticky = (moduleId: number) => {
    const newSticky: Sticky = {
      id: nextStickyId,
      title: 'New Topic',
      tasks: []
    };
    setTraining(prev => ({
      ...prev,
      modules: prev.modules.map(module =>
        module.id === moduleId
          ? { ...module, stickies: [...module.stickies, newSticky] }
          : module
      )
    }));
    setNextStickyId(prev => prev + 1);
    setExpandedStickies(prev => [...prev, newSticky.id]);
  };

  const addTask = (moduleId: number, stickyId: number) => {
    const newTask: Task = {
      id: nextTaskId,
      title: 'New Task',
      type: 'document',
      completed: false
    };
    setTraining(prev => ({
      ...prev,
      modules: prev.modules.map(module =>
        module.id === moduleId
          ? {
              ...module,
              stickies: module.stickies.map(sticky =>
                sticky.id === stickyId
                  ? { ...sticky, tasks: [...sticky.tasks, newTask] }
                  : sticky
              )
            }
          : module
      )
    }));
    setNextTaskId(prev => prev + 1);
  };

  const toggleModule = (moduleId: number) => {
    setExpandedModules(prev => 
      prev.includes(moduleId) 
        ? prev.filter(id => id !== moduleId)
        : [...prev, moduleId]
    );
  };

  const toggleSticky = (stickyId: number) => {
    setExpandedStickies(prev => 
      prev.includes(stickyId) 
        ? prev.filter(id => id !== stickyId)
        : [...prev, stickyId]
    );
  };

  const getTaskIcon = (type: 'video' | 'document' | 'assessment') => {
    switch(type) {
      case 'video': return 'M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z M21 12a9 9 0 11-18 0 9 9 0 0118 0z';
      case 'document': return 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z';
      case 'assessment': return 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4';
      default: return 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z';
    }
  };

  return (
    <div className="screen editor-screen">
      {/* Training Header */}
      <div className="editor-header">
        <div className="editor-meta">
          <StatusBadge status={training.status} />
          <span className="editor-version">Version 1</span>
        </div>
        <input 
          type="text" 
          className="editor-title-input" 
          defaultValue={training.title}
          placeholder="Training Title"
        />
        <textarea 
          className="editor-description-input"
          defaultValue={training.description}
          placeholder="Add a description..."
          rows={2}
        />
      </div>

      {/* Action Bar */}
      <div className="editor-actions">
        <button className="action-chip">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
            <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
          </svg>
          Edit
        </button>
        <button className="action-chip">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
            <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>
          </svg>
          Clone
        </button>
        <button className="action-chip">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/>
            <polyline points="12 6 12 12 16 14"/>
          </svg>
          History
        </button>
        <button className="action-chip accent">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>
          Submit
        </button>
      </div>

      {/* Module Tree */}
      <div className="module-tree">
        <div className="tree-header">
          <h3>Content Structure</h3>
          <button className="add-btn" onClick={addModule}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="5" x2="12" y2="19"/>
              <line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            Add Module
          </button>
        </div>

        {training.modules.map((module, moduleIndex) => (
          <div key={module.id} className="module-item">
            <div 
              className={`module-header ${expandedModules.includes(module.id) ? 'expanded' : ''}`}
              onClick={() => toggleModule(module.id)}
            >
              <div className="module-drag">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="9" cy="5" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="9" cy="19" r="1"/>
                  <circle cx="15" cy="5" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="19" r="1"/>
                </svg>
              </div>
              <div className="module-expand">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points={expandedModules.includes(module.id) ? "6 9 12 15 18 9" : "9 18 15 12 9 6"}/>
                </svg>
              </div>
              <span className="module-number">{moduleIndex + 1}</span>
              <span className="module-title">{module.title}</span>
              <span className="module-count">{module.stickies.length} topics</span>
            </div>

            {expandedModules.includes(module.id) && (
              <div className="stickies-container">
                {module.stickies.map((sticky, stickyIndex) => (
                  <div key={sticky.id} className="sticky-item">
                    <div 
                      className={`sticky-header ${expandedStickies.includes(sticky.id) ? 'expanded' : ''}`}
                      onClick={() => toggleSticky(sticky.id)}
                    >
                      <div className="sticky-drag">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <circle cx="9" cy="5" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="9" cy="19" r="1"/>
                          <circle cx="15" cy="5" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="19" r="1"/>
                        </svg>
                      </div>
                      <div className="sticky-expand">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points={expandedStickies.includes(sticky.id) ? "6 9 12 15 18 9" : "9 18 15 12 9 6"}/>
                        </svg>
                      </div>
                      <span className="sticky-title">{sticky.title}</span>
                      <span className="sticky-count">{sticky.tasks.length} tasks</span>
                    </div>

                    {expandedStickies.includes(sticky.id) && (
                      <div className="tasks-container">
                        {sticky.tasks.map((task, taskIndex) => (
                          <div key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
                            <div className="task-drag">
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="9" cy="5" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="9" cy="19" r="1"/>
                                <circle cx="15" cy="5" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="19" r="1"/>
                              </svg>
                            </div>
                            <div className={`task-icon ${task.type}`}>
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d={getTaskIcon(task.type as 'video' | 'document' | 'assessment')}/>
                              </svg>
                            </div>
                            <span className="task-title">{task.title}</span>
                            <div className={`task-status ${task.completed ? 'done' : ''}`}>
                              {task.completed && (
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                  <polyline points="20 6 9 17 4 12"/>
                                </svg>
                              )}
                            </div>
                          </div>
                        ))}
                        <button className="add-task-btn" onClick={() => addTask(module.id, sticky.id)}>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="12" y1="5" x2="12" y2="19"/>
                            <line x1="5" y1="12" x2="19" y2="12"/>
                          </svg>
                          Add Task
                        </button>
                      </div>
                    )}
                  </div>
                ))}
                <button className="add-sticky-btn" onClick={() => addSticky(module.id)}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="12" y1="5" x2="12" y2="19"/>
                    <line x1="5" y1="12" x2="19" y2="12"/>
                  </svg>
                  Add Topic
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

// ============================================
// COMPONENT: AI Generation Screen
// ============================================
interface AIGenerationScreenProps {
  onBack: () => void;
  onGenerate: () => void;
}

const AIGenerationScreen = ({ onBack, onGenerate }: AIGenerationScreenProps) => {
  const [prompt, setPrompt] = useState<string>('');
  const [selectedSources, setSelectedSources] = useState<number[]>([]);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [generatedContent, setGeneratedContent] = useState<GeneratedContent | null>(null);

  const knowledgeSources = [
    { id: 1, name: 'GitHub Documentation', type: 'url', icon: '🌐' },
    { id: 2, name: 'Git Best Practices.pdf', type: 'document', icon: '📄' },
    { id: 3, name: 'Company Git Standards', type: 'text', icon: '📝' },
  ];

  const toggleSource = (sourceId: number) => {
    setSelectedSources(prev => 
      prev.includes(sourceId)
        ? prev.filter(id => id !== sourceId)
        : [...prev, sourceId]
    );
  };

  const handleGenerate = () => {
    setIsGenerating(true);
    // Simulate generation
    setTimeout(() => {
      setIsGenerating(false);
      setGeneratedContent({
        title: 'GitHub Repository Management',
        modules: [
          {
            title: 'Introduction to Repositories',
            status: 'pending',
            stickies: [
              { title: 'What is a Repository?', tasks: 3 },
              { title: 'Repository Structure', tasks: 2 },
            ]
          },
          {
            title: 'Creating & Cloning Repos',
            status: 'pending',
            stickies: [
              { title: 'Creating a New Repository', tasks: 4 },
              { title: 'Cloning Existing Repos', tasks: 3 },
            ]
          },
          {
            title: 'Branch Management',
            status: 'pending',
            stickies: [
              { title: 'Understanding Branches', tasks: 2 },
              { title: 'Creating & Merging', tasks: 4 },
            ]
          }
        ]
      });
    }, 2000);
  };

  return (
    <div className="screen ai-screen">
      {!generatedContent ? (
        <>
          <div className="ai-header">
            <div className="ai-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
              </svg>
            </div>
            <h2>AI Training Generator</h2>
            <p>Describe the training you want to create and our AI will generate a complete structure with content.</p>
          </div>

          <div className="ai-form">
            <div className="form-group">
              <label>Describe your training</label>
              <textarea
                className="prompt-input"
                placeholder="E.g., Create a training to teach developers how to use GitHub repositories effectively, including creating repos, cloning, branching, and pull requests..."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                rows={5}
              />
            </div>

            <div className="form-group">
              <label>Knowledge Sources (Optional)</label>
              <p className="form-hint">Select sources to provide context for the AI</p>
              <div className="sources-list">
                {knowledgeSources.map(source => (
                  <button
                    key={source.id}
                    className={`source-chip ${selectedSources.includes(source.id) ? 'selected' : ''}`}
                    onClick={() => toggleSource(source.id)}
                  >
                    <span className="source-icon">{source.icon}</span>
                    <span className="source-name">{source.name}</span>
                    {selectedSources.includes(source.id) && (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    )}
                  </button>
                ))}
              </div>
            </div>

            <button 
              className="generate-btn"
              disabled={!prompt.trim() || isGenerating}
              onClick={handleGenerate}
            >
              {isGenerating ? (
                <>
                  <div className="spinner"></div>
                  <span>Generating...</span>
                </>
              ) : (
                <>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
                  </svg>
                  <span>Generate Training</span>
                </>
              )}
            </button>
          </div>
        </>
      ) : (
        <div className="generation-results">
          <div className="results-header">
            <h2>Generated Training</h2>
            <p>Review the generated content and accept, edit, or regenerate each section.</p>
          </div>

          <div className="generated-title">
            <label>Training Title</label>
            <div className="editable-field">
              <input type="text" defaultValue={generatedContent.title} />
              <div className="field-actions">
                <button className="field-btn accept">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </button>
                <button className="field-btn regenerate">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M1 4v6h6M23 20v-6h-6"/>
                    <path d="M20.49 9A9 9 0 005.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 013.51 15"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <div className="generated-modules">
            {generatedContent.modules.map((module: GeneratedModule, index: number) => (
              <div key={index} className="generated-module">
                <div className="module-review-header">
                  <span className="module-badge">Module {index + 1}</span>
                  <div className="module-actions">
                    <button className="action-sm accept">Accept</button>
                    <button className="action-sm edit">Edit</button>
                    <button className="action-sm regen">Regenerate</button>
                  </div>
                </div>
                <h4>{module.title}</h4>
                <div className="module-preview">
                  {module.stickies.map((sticky: { title: string; tasks: number }, sIdx: number) => (
                    <div key={sIdx} className="preview-sticky">
                      <span className="preview-icon">📌</span>
                      <span>{sticky.title}</span>
                      <span className="preview-tasks">{sticky.tasks} tasks</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="results-actions">
            <button className="btn-secondary" onClick={() => setGeneratedContent(null)}>
              Start Over
            </button>
            <button className="btn-primary">
              Accept All & Create Training
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================
// COMPONENT: Knowledge Base Screen
// ============================================
const KnowledgeBaseScreen = () => {
  const sources: KnowledgeSource[] = [
    { id: 1, name: 'GitHub Documentation', type: 'url', icon: '🌐', url: 'docs.github.com', addedAt: 'Jan 5', size: '2.3 MB' },
    { id: 2, name: 'Git Best Practices.pdf', type: 'document', icon: '📄', addedAt: 'Jan 7', size: '1.1 MB' },
    { id: 3, name: 'Company Git Standards', type: 'text', icon: '📝', addedAt: 'Jan 8', size: '24 KB' },
    { id: 4, name: 'Security Guidelines.docx', type: 'document', icon: '📄', addedAt: 'Jan 9', size: '890 KB' },
  ];

  const getTypeIcon = (type: 'url' | 'document' | 'text') => {
    switch(type) {
      case 'url': return '🌐';
      case 'document': return '📄';
      case 'text': return '📝';
      default: return '📁';
    }
  };

  return (
    <div className="screen kb-screen">
      <div className="kb-header">
        <h2>Knowledge Base</h2>
        <p>Manage sources that AI uses to generate training content.</p>
      </div>

      <div className="kb-actions">
        <button className="kb-action-btn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
            <polyline points="17 8 12 3 7 8"/>
            <line x1="12" y1="3" x2="12" y2="15"/>
          </svg>
          <span>Upload File</span>
        </button>
        <button className="kb-action-btn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/>
            <line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <span>Add URL</span>
        </button>
        <button className="kb-action-btn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
            <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
          </svg>
          <span>Add Text</span>
        </button>
      </div>

      <div className="kb-list">
        {sources.map(source => (
          <div key={source.id} className="kb-item">
            <div className="kb-item-icon">{getTypeIcon(source.type as 'url' | 'document' | 'text')}</div>
            <div className="kb-item-info">
              <h4>{source.name}</h4>
              <div className="kb-item-meta">
                <span>{source.addedAt}</span>
                <span>•</span>
                <span>{source.size}</span>
              </div>
            </div>
            <button className="kb-item-menu">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="1"/>
                <circle cx="19" cy="12" r="1"/>
                <circle cx="5" cy="12" r="1"/>
              </svg>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

// ============================================
// COMPONENT: Task Editor (Assessment Builder)
// ============================================
const AssessmentBuilder = () => {
  const questionTypes = [
    { id: 'mc', label: 'Multiple Choice', icon: '○' },
    { id: 'ms', label: 'Multi-Select', icon: '☐' },
    { id: 'tf', label: 'True/False', icon: '◐' },
    { id: 'fill', label: 'Fill in Blank', icon: '___' },
    { id: 'match', label: 'Matching', icon: '↔' },
    { id: 'order', label: 'Ordering', icon: '↕' },
  ];

  const [questions, setQuestions] = useState([
    { id: 1, type: 'mc', prompt: 'What command is used to clone a repository?', points: 10 },
    { id: 2, type: 'tf', prompt: 'Git and GitHub are the same thing.', points: 5 },
  ]);

  return (
    <div className="screen assessment-screen">
      <div className="assessment-header">
        <h2>Assessment Builder</h2>
        <div className="assessment-settings">
          <div className="setting-item">
            <label>Passing Score</label>
            <input type="number" defaultValue={80} min={0} max={100} />
            <span>%</span>
          </div>
          <div className="setting-item">
            <label>Retry Limit</label>
            <select defaultValue="unlimited">
              <option value="unlimited">Unlimited</option>
              <option value="1">1 attempt</option>
              <option value="3">3 attempts</option>
              <option value="5">5 attempts</option>
            </select>
          </div>
        </div>
      </div>

      <div className="question-types">
        <p>Add Question</p>
        <div className="type-chips">
          {questionTypes.map(type => (
            <button key={type.id} className="type-chip">
              <span className="type-icon">{type.icon}</span>
              <span>{type.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="questions-list">
        {questions.map((question, index) => (
          <div key={question.id} className="question-card">
            <div className="question-header">
              <span className="question-number">Q{index + 1}</span>
              <span className="question-type">{questionTypes.find(t => t.id === question.type)?.label}</span>
              <span className="question-points">{question.points} pts</span>
              <button className="question-menu">⋮</button>
            </div>
            <p className="question-prompt">{question.prompt}</p>
            <div className="question-footer">
              <button className="edit-question-btn">Edit Question</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ============================================
// MAIN APP COMPONENT
// ============================================
const TrainingAuthoringApp = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [currentScreen, setCurrentScreen] = useState('dashboard');
  const [selectedTrainingId, setSelectedTrainingId] = useState<number | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavigate = (screen: string, id: number | null = null) => {
    setCurrentScreen(screen);
    if (id) setSelectedTrainingId(id);
  };

  const handleBack = () => {
    setCurrentScreen('dashboard');
    setSelectedTrainingId(null);
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    if (tab === 'dashboard') setCurrentScreen('dashboard');
    else if (tab === 'trainings') setCurrentScreen('trainings');
    else if (tab === 'ai') setCurrentScreen('ai-generate');
    else if (tab === 'knowledge') setCurrentScreen('knowledge');
  };

  const getScreenTitle = () => {
    switch(currentScreen) {
      case 'dashboard': return 'Dashboard';
      case 'trainings': return 'Trainings';
      case 'editor': return 'Edit Training';
      case 'ai-generate': return 'AI Generate';
      case 'knowledge': return 'Knowledge Base';
      case 'create': return 'New Training';
      default: return 'Training System';
    }
  };

  const showBack = ['editor', 'create', 'assessment'].includes(currentScreen);

  return (
    <div className="app">
      <MobileHeader 
        title={getScreenTitle()} 
        onMenuClick={() => setMenuOpen(true)}
        onBack={handleBack}
        showBack={showBack}
      />
      
      <main className="main-content">
        {currentScreen === 'dashboard' && (
          <DashboardScreen onNavigate={handleNavigate} />
        )}
        {currentScreen === 'trainings' && (
          <TrainingsScreen onNavigate={handleNavigate} />
        )}
        {currentScreen === 'editor' && (
          <TrainingEditorScreen trainingId={selectedTrainingId} onBack={handleBack} />
        )}
        {currentScreen === 'create' && (
          <TrainingEditorScreen trainingId={null} onBack={handleBack} />
        )}
        {currentScreen === 'ai-generate' && (
          <AIGenerationScreen onBack={handleBack} onGenerate={() => {}} />
        )}
        {currentScreen === 'knowledge' && (
          <KnowledgeBaseScreen />
        )}
        {currentScreen === 'assessment' && (
          <AssessmentBuilder />
        )}
      </main>

      <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />

      <style>{`
        /* ============================================
           CSS RESET & BASE STYLES
           ============================================ */
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .app {
          font-family: 'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif;
          background: linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%);
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          color: #1e293b;
        }

        /* ============================================
           MOBILE HEADER
           ============================================ */
        .mobile-header {
          position: sticky;
          top: 0;
          z-index: 100;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 16px;
          background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
          color: white;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
        }

        .header-left, .header-right {
          width: 44px;
        }

        .header-title {
          font-size: 17px;
          font-weight: 600;
          letter-spacing: -0.3px;
        }

        .icon-btn {
          background: rgba(255, 255, 255, 0.1);
          border: none;
          border-radius: 10px;
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          cursor: pointer;
          transition: all 0.2s;
        }

        .icon-btn:active {
          transform: scale(0.95);
          background: rgba(255, 255, 255, 0.2);
        }

        /* ============================================
           BOTTOM NAVIGATION
           ============================================ */
        .bottom-nav {
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
          display: flex;
          justify-content: space-around;
          padding: 8px 4px 24px;
          background: white;
          border-top: 1px solid #e2e8f0;
          box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.08);
        }

        .nav-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          padding: 8px 12px;
          border: none;
          background: none;
          color: #94a3b8;
          font-size: 11px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
          border-radius: 12px;
        }

        .nav-item.active {
          color: #2563eb;
        }

        .nav-item.active svg {
          stroke: #2563eb;
        }

        .nav-item:active {
          background: #f1f5f9;
        }

        /* ============================================
           MAIN CONTENT
           ============================================ */
        .main-content {
          flex: 1;
          padding-bottom: 90px;
          overflow-y: auto;
        }

        .screen {
          padding: 20px 16px;
          animation: fadeIn 0.3s ease;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* ============================================
           STATS GRID
           ============================================ */
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
          margin-bottom: 24px;
        }

        .stat-card {
          background: white;
          border-radius: 16px;
          padding: 16px;
          display: flex;
          align-items: center;
          gap: 12px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
          border: 1px solid #e2e8f0;
        }

        .stat-icon {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .stat-content {
          display: flex;
          flex-direction: column;
        }

        .stat-value {
          font-size: 22px;
          font-weight: 700;
          color: #0f172a;
          line-height: 1;
        }

        .stat-label {
          font-size: 12px;
          color: #64748b;
          margin-top: 2px;
        }

        /* ============================================
           SECTIONS
           ============================================ */
        .section {
          margin-bottom: 24px;
        }

        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
        }

        .section-title {
          font-size: 18px;
          font-weight: 700;
          color: #0f172a;
        }

        .link-btn {
          background: none;
          border: none;
          color: #2563eb;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
        }

        /* ============================================
           QUICK ACTIONS
           ============================================ */
        .quick-actions {
          display: flex;
          gap: 12px;
        }

        .action-btn {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 14px 20px;
          border: none;
          border-radius: 14px;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }

        .action-btn.primary {
          background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
          color: white;
          box-shadow: 0 4px 14px rgba(37, 99, 235, 0.35);
        }

        .action-btn.accent {
          background: linear-gradient(135deg, #f97316 0%, #ea580c 100%);
          color: white;
          box-shadow: 0 4px 14px rgba(249, 115, 22, 0.35);
        }

        .action-btn:active {
          transform: scale(0.98);
        }

        /* ============================================
           TRAINING CARDS
           ============================================ */
        .trainings-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .training-card {
          background: white;
          border-radius: 16px;
          padding: 16px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
          border: 1px solid #e2e8f0;
          cursor: pointer;
          transition: all 0.2s;
        }

        .training-card:active {
          transform: scale(0.99);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
        }

        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
        }

        .status-badge {
          padding: 4px 10px;
          border-radius: 20px;
          font-size: 11px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .card-version {
          font-size: 12px;
          color: #94a3b8;
          font-weight: 500;
        }

        .card-title {
          font-size: 16px;
          font-weight: 700;
          color: #0f172a;
          margin-bottom: 4px;
        }

        .card-description {
          font-size: 13px;
          color: #64748b;
          margin-bottom: 12px;
          line-height: 1.4;
        }

        .card-meta {
          display: flex;
          gap: 16px;
          margin-bottom: 12px;
        }

        .meta-item {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          color: #64748b;
        }

        .meta-item svg {
          stroke: #94a3b8;
        }

        .card-progress {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .progress-bar {
          flex: 1;
          height: 6px;
          background: #e2e8f0;
          border-radius: 3px;
          overflow: hidden;
        }

        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #2563eb 0%, #3b82f6 100%);
          border-radius: 3px;
          transition: width 0.3s;
        }

        .progress-text {
          font-size: 12px;
          color: #64748b;
          font-weight: 500;
          white-space: nowrap;
        }

        /* ============================================
           EDITOR SCREEN
           ============================================ */
        .editor-screen {
          padding-top: 16px;
        }

        .editor-header {
          background: white;
          margin: -20px -16px 16px;
          padding: 16px;
          border-bottom: 1px solid #e2e8f0;
        }

        .editor-meta {
          display: flex;
          gap: 12px;
          margin-bottom: 12px;
        }

        .editor-version {
          font-size: 12px;
          color: #64748b;
          padding: 4px 8px;
          background: #f1f5f9;
          border-radius: 6px;
        }

        .editor-title-input {
          width: 100%;
          font-size: 22px;
          font-weight: 700;
          border: none;
          outline: none;
          color: #0f172a;
          margin-bottom: 8px;
        }

        .editor-description-input {
          width: 100%;
          font-size: 14px;
          border: none;
          outline: none;
          color: #64748b;
          resize: none;
          line-height: 1.5;
        }

        .editor-actions {
          display: flex;
          gap: 8px;
          overflow-x: auto;
          padding-bottom: 8px;
          margin-bottom: 16px;
        }

        .action-chip {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 8px 14px;
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 20px;
          font-size: 13px;
          font-weight: 500;
          color: #475569;
          cursor: pointer;
          white-space: nowrap;
          transition: all 0.2s;
        }

        .action-chip:active {
          background: #f1f5f9;
        }

        .action-chip.accent {
          background: #fef3c7;
          border-color: #fcd34d;
          color: #92400e;
        }

        /* ============================================
           MODULE TREE
           ============================================ */
        .module-tree {
          background: white;
          border-radius: 16px;
          border: 1px solid #e2e8f0;
          overflow: hidden;
        }

        .tree-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 16px;
          border-bottom: 1px solid #e2e8f0;
          background: #f8fafc;
        }

        .tree-header h3 {
          font-size: 15px;
          font-weight: 600;
          color: #0f172a;
        }

        .add-btn {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 8px 12px;
          background: #2563eb;
          border: none;
          border-radius: 8px;
          color: white;
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
        }

        .module-item {
          border-bottom: 1px solid #e2e8f0;
        }

        .module-item:last-child {
          border-bottom: none;
        }

        .module-header {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 14px 16px;
          cursor: pointer;
          transition: background 0.2s;
        }

        .module-header:active {
          background: #f8fafc;
        }

        .module-drag, .sticky-drag, .task-drag {
          color: #cbd5e1;
          cursor: grab;
        }

        .module-expand, .sticky-expand {
          color: #94a3b8;
          transition: transform 0.2s;
        }

        .module-header.expanded .module-expand,
        .sticky-header.expanded .sticky-expand {
          transform: rotate(0deg);
        }

        .module-number {
          width: 24px;
          height: 24px;
          background: #2563eb;
          color: white;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          font-weight: 600;
        }

        .module-title {
          flex: 1;
          font-size: 14px;
          font-weight: 600;
          color: #0f172a;
        }

        .module-count {
          font-size: 12px;
          color: #94a3b8;
        }

        .stickies-container {
          padding-left: 24px;
          background: #fafbfc;
        }

        .sticky-item {
          border-top: 1px solid #e2e8f0;
        }

        .sticky-header {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 16px;
          cursor: pointer;
        }

        .sticky-title {
          flex: 1;
          font-size: 13px;
          font-weight: 500;
          color: #334155;
        }

        .sticky-count {
          font-size: 11px;
          color: #94a3b8;
        }

        .tasks-container {
          padding-left: 24px;
          background: #f1f5f9;
        }

        .task-item {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 16px;
          border-top: 1px solid #e2e8f0;
        }

        .task-icon {
          width: 28px;
          height: 28px;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .task-icon.video { background: #fee2e2; color: #dc2626; }
        .task-icon.document { background: #dbeafe; color: #2563eb; }
        .task-icon.assessment { background: #d1fae5; color: #059669; }

        .task-title {
          flex: 1;
          font-size: 13px;
          color: #475569;
        }

        .task-item.completed .task-title {
          text-decoration: line-through;
          color: #94a3b8;
        }

        .task-status {
          width: 20px;
          height: 20px;
          border: 2px solid #cbd5e1;
          border-radius: 50%;
        }

        .task-status.done {
          background: #10b981;
          border-color: #10b981;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }

        .add-task-btn, .add-sticky-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          width: 100%;
          padding: 10px;
          border: none;
          background: transparent;
          color: #64748b;
          font-size: 12px;
          cursor: pointer;
          border-top: 1px dashed #cbd5e1;
        }

        .add-task-btn:hover, .add-sticky-btn:hover {
          background: rgba(37, 99, 235, 0.05);
          color: #2563eb;
        }

        /* ============================================
           AI GENERATION SCREEN
           ============================================ */
        .ai-screen {
          padding-top: 24px;
        }

        .ai-header {
          text-align: center;
          margin-bottom: 32px;
        }

        .ai-icon {
          width: 80px;
          height: 80px;
          margin: 0 auto 16px;
          background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
          border-radius: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #d97706;
        }

        .ai-header h2 {
          font-size: 22px;
          font-weight: 700;
          color: #0f172a;
          margin-bottom: 8px;
        }

        .ai-header p {
          font-size: 14px;
          color: #64748b;
          line-height: 1.5;
        }

        .ai-form {
          background: white;
          border-radius: 20px;
          padding: 20px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
        }

        .form-group {
          margin-bottom: 20px;
        }

        .form-group label {
          display: block;
          font-size: 14px;
          font-weight: 600;
          color: #0f172a;
          margin-bottom: 8px;
        }

        .form-hint {
          font-size: 12px;
          color: #94a3b8;
          margin-bottom: 12px;
        }

        .prompt-input {
          width: 100%;
          padding: 14px;
          border: 2px solid #e2e8f0;
          border-radius: 12px;
          font-size: 15px;
          line-height: 1.5;
          resize: none;
          transition: border-color 0.2s;
        }

        .prompt-input:focus {
          outline: none;
          border-color: #2563eb;
        }

        .sources-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .source-chip {
          display: flex;
          align-items: center;
          gap: 10px;
          width: 100%;
          padding: 12px 14px;
          background: #f8fafc;
          border: 2px solid #e2e8f0;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.2s;
          text-align: left;
        }

        .source-chip.selected {
          background: #eff6ff;
          border-color: #2563eb;
        }

        .source-icon {
          font-size: 18px;
        }

        .source-name {
          flex: 1;
          font-size: 14px;
          font-weight: 500;
          color: #334155;
        }

        .generate-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 16px;
          background: linear-gradient(135deg, #f97316 0%, #ea580c 100%);
          border: none;
          border-radius: 14px;
          color: white;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          box-shadow: 0 4px 14px rgba(249, 115, 22, 0.35);
          transition: all 0.2s;
        }

        .generate-btn:disabled {
          background: #94a3b8;
          box-shadow: none;
          cursor: not-allowed;
        }

        .spinner {
          width: 20px;
          height: 20px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-top-color: white;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        /* Generation Results */
        .generation-results {
          animation: fadeIn 0.4s ease;
        }

        .results-header {
          margin-bottom: 24px;
        }

        .results-header h2 {
          font-size: 22px;
          font-weight: 700;
          color: #0f172a;
          margin-bottom: 8px;
        }

        .results-header p {
          font-size: 14px;
          color: #64748b;
        }

        .generated-title {
          background: white;
          border-radius: 16px;
          padding: 16px;
          margin-bottom: 16px;
          border: 1px solid #e2e8f0;
        }

        .generated-title label {
          font-size: 12px;
          color: #64748b;
          margin-bottom: 8px;
          display: block;
        }

        .editable-field {
          display: flex;
          gap: 8px;
        }

        .editable-field input {
          flex: 1;
          font-size: 18px;
          font-weight: 600;
          border: none;
          outline: none;
          color: #0f172a;
        }

        .field-actions {
          display: flex;
          gap: 4px;
        }

        .field-btn {
          width: 32px;
          height: 32px;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .field-btn.accept {
          background: #d1fae5;
          color: #059669;
        }

        .field-btn.regenerate {
          background: #f1f5f9;
          color: #64748b;
        }

        .generated-modules {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 24px;
        }

        .generated-module {
          background: white;
          border-radius: 16px;
          padding: 16px;
          border: 1px solid #e2e8f0;
        }

        .module-review-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 10px;
        }

        .module-badge {
          font-size: 11px;
          font-weight: 600;
          color: #2563eb;
          background: #eff6ff;
          padding: 4px 10px;
          border-radius: 6px;
        }

        .module-actions {
          display: flex;
          gap: 6px;
        }

        .action-sm {
          padding: 6px 10px;
          border: none;
          border-radius: 6px;
          font-size: 11px;
          font-weight: 500;
          cursor: pointer;
        }

        .action-sm.accept {
          background: #d1fae5;
          color: #059669;
        }

        .action-sm.edit {
          background: #f1f5f9;
          color: #475569;
        }

        .action-sm.regen {
          background: #fef3c7;
          color: #92400e;
        }

        .generated-module h4 {
          font-size: 15px;
          font-weight: 600;
          color: #0f172a;
          margin-bottom: 12px;
        }

        .module-preview {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .preview-sticky {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px;
          background: #f8fafc;
          border-radius: 8px;
          font-size: 13px;
        }

        .preview-icon {
          font-size: 14px;
        }

        .preview-sticky span:nth-child(2) {
          flex: 1;
          color: #334155;
        }

        .preview-tasks {
          font-size: 11px;
          color: #94a3b8;
        }

        .results-actions {
          display: flex;
          gap: 12px;
        }

        .btn-secondary {
          flex: 1;
          padding: 14px;
          background: white;
          border: 2px solid #e2e8f0;
          border-radius: 12px;
          font-size: 15px;
          font-weight: 600;
          color: #475569;
          cursor: pointer;
        }

        .btn-primary {
          flex: 2;
          padding: 14px;
          background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
          border: none;
          border-radius: 12px;
          font-size: 15px;
          font-weight: 600;
          color: white;
          cursor: pointer;
          box-shadow: 0 4px 14px rgba(37, 99, 235, 0.35);
        }

        /* ============================================
           KNOWLEDGE BASE SCREEN
           ============================================ */
        .kb-screen {
          padding-top: 24px;
        }

        .kb-header {
          margin-bottom: 24px;
        }

        .kb-header h2 {
          font-size: 22px;
          font-weight: 700;
          color: #0f172a;
          margin-bottom: 8px;
        }

        .kb-header p {
          font-size: 14px;
          color: #64748b;
        }

        .kb-actions {
          display: flex;
          gap: 8px;
          margin-bottom: 24px;
          overflow-x: auto;
        }

        .kb-action-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 16px;
          background: white;
          border: 2px solid #e2e8f0;
          border-radius: 12px;
          font-size: 13px;
          font-weight: 500;
          color: #475569;
          cursor: pointer;
          white-space: nowrap;
          transition: all 0.2s;
        }

        .kb-action-btn:active {
          background: #f8fafc;
          border-color: #cbd5e1;
        }

        .kb-list {
          background: white;
          border-radius: 16px;
          border: 1px solid #e2e8f0;
          overflow: hidden;
        }

        .kb-item {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 16px;
          border-bottom: 1px solid #e2e8f0;
        }

        .kb-item:last-child {
          border-bottom: none;
        }

        .kb-item-icon {
          width: 44px;
          height: 44px;
          background: #f1f5f9;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
        }

        .kb-item-info {
          flex: 1;
        }

        .kb-item-info h4 {
          font-size: 14px;
          font-weight: 600;
          color: #0f172a;
          margin-bottom: 4px;
        }

        .kb-item-meta {
          display: flex;
          gap: 8px;
          font-size: 12px;
          color: #94a3b8;
        }

        .kb-item-menu {
          width: 36px;
          height: 36px;
          background: none;
          border: none;
          color: #94a3b8;
          cursor: pointer;
          border-radius: 8px;
        }

        .kb-item-menu:active {
          background: #f1f5f9;
        }

        /* ============================================
           ASSESSMENT BUILDER
           ============================================ */
        .assessment-screen {
          padding-top: 16px;
        }

        .assessment-header {
          margin-bottom: 20px;
        }

        .assessment-header h2 {
          font-size: 20px;
          font-weight: 700;
          color: #0f172a;
          margin-bottom: 16px;
        }

        .assessment-settings {
          display: flex;
          gap: 12px;
        }

        .setting-item {
          flex: 1;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px;
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
        }

        .setting-item label {
          font-size: 12px;
          color: #64748b;
        }

        .setting-item input,
        .setting-item select {
          flex: 1;
          border: none;
          font-size: 14px;
          font-weight: 600;
          color: #0f172a;
          text-align: right;
          outline: none;
        }

        .question-types {
          margin-bottom: 20px;
        }

        .question-types p {
          font-size: 13px;
          color: #64748b;
          margin-bottom: 10px;
        }

        .type-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .type-chip {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 10px 14px;
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          font-size: 12px;
          font-weight: 500;
          color: #475569;
          cursor: pointer;
          transition: all 0.2s;
        }

        .type-chip:active {
          background: #eff6ff;
          border-color: #2563eb;
          color: #2563eb;
        }

        .type-icon {
          font-size: 14px;
        }

        .questions-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .question-card {
          background: white;
          border-radius: 16px;
          padding: 16px;
          border: 1px solid #e2e8f0;
        }

        .question-header {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 12px;
        }

        .question-number {
          width: 28px;
          height: 28px;
          background: #2563eb;
          color: white;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          font-weight: 600;
        }

        .question-type {
          flex: 1;
          font-size: 11px;
          color: #64748b;
          background: #f1f5f9;
          padding: 4px 8px;
          border-radius: 4px;
        }

        .question-points {
          font-size: 12px;
          font-weight: 600;
          color: #059669;
        }

        .question-menu {
          width: 28px;
          height: 28px;
          background: none;
          border: none;
          color: #94a3b8;
          cursor: pointer;
          font-size: 18px;
        }

        .question-prompt {
          font-size: 14px;
          color: #0f172a;
          line-height: 1.5;
          margin-bottom: 12px;
        }

        .question-footer {
          border-top: 1px solid #e2e8f0;
          padding-top: 12px;
        }

        .edit-question-btn {
          padding: 8px 16px;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 500;
          color: #475569;
          cursor: pointer;
        }

        /* ============================================
           RESPONSIVE - TABLET & DESKTOP
           ============================================ */
        @media (min-width: 768px) {
          .app {
            max-width: 1200px;
            margin: 0 auto;
          }

          .stats-grid {
            grid-template-columns: repeat(4, 1fr);
          }

          .trainings-list {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
          }

          .quick-actions {
            max-width: 400px;
          }

          .ai-form {
            max-width: 600px;
            margin: 0 auto;
          }
        }

        @media (min-width: 1024px) {
          .trainings-list {
            grid-template-columns: repeat(3, 1fr);
          }

          .bottom-nav {
            display: none;
          }

          .main-content {
            padding-bottom: 40px;
          }
        }
      `}</style>
    </div>
  );
};

export default TrainingAuthoringApp;
