import React, { useState, useEffect, useCallback } from 'react';

// ============================================
// ADDITIONAL SCREENS & COMPONENTS
// This file extends the main training-ui-complete.jsx
// with Settings, Help, Analytics, and more
// ============================================

// ============================================
// SETTINGS SCREEN
// ============================================

const SettingsScreen = ({ onBack, onShowToast }) => {
  const [settings, setSettings] = useState({
    notifications: {
      email: true,
      push: true,
      reviewReminders: true,
      publishAlerts: true,
    },
    editor: {
      autoSave: true,
      autoSaveInterval: 30,
      showWordCount: true,
      spellCheck: true,
    },
    ai: {
      defaultModel: 'balanced',
      includeExamples: true,
      generateAssessments: true,
    },
    display: {
      theme: 'light',
      compactMode: false,
      showTutorials: true,
    },
  });

  const [expandedSection, setExpandedSection] = useState('notifications');

  const updateSetting = (category, key, value) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [key]: value,
      },
    }));
    onShowToast?.('Settings updated');
  };

  const Toggle = ({ value, onChange }) => (
    <button
      className={`settings-toggle ${value ? 'active' : ''}`}
      onClick={() => onChange(!value)}
    >
      <div className="toggle-thumb" />
    </button>
  );

  return (
    <div className="screen settings-screen">
      <div className="settings-header">
        <h2>Settings</h2>
        <p>Customize your authoring experience</p>
      </div>

      {/* Notifications Section */}
      <div className="settings-section">
        <button
          className={`section-toggle ${expandedSection === 'notifications' ? 'expanded' : ''}`}
          onClick={() => setExpandedSection(expandedSection === 'notifications' ? '' : 'notifications')}
        >
          <div className="section-icon">🔔</div>
          <span className="section-name">Notifications</span>
          <span className="chevron">{expandedSection === 'notifications' ? '▼' : '▶'}</span>
        </button>
        {expandedSection === 'notifications' && (
          <div className="section-content">
            <div className="setting-row">
              <div className="setting-info">
                <h4>Email Notifications</h4>
                <p>Receive updates via email</p>
              </div>
              <Toggle
                value={settings.notifications.email}
                onChange={(v) => updateSetting('notifications', 'email', v)}
              />
            </div>
            <div className="setting-row">
              <div className="setting-info">
                <h4>Push Notifications</h4>
                <p>Browser and mobile alerts</p>
              </div>
              <Toggle
                value={settings.notifications.push}
                onChange={(v) => updateSetting('notifications', 'push', v)}
              />
            </div>
            <div className="setting-row">
              <div className="setting-info">
                <h4>Review Reminders</h4>
                <p>Notify when content needs review</p>
              </div>
              <Toggle
                value={settings.notifications.reviewReminders}
                onChange={(v) => updateSetting('notifications', 'reviewReminders', v)}
              />
            </div>
            <div className="setting-row">
              <div className="setting-info">
                <h4>Publish Alerts</h4>
                <p>Notify when content is published</p>
              </div>
              <Toggle
                value={settings.notifications.publishAlerts}
                onChange={(v) => updateSetting('notifications', 'publishAlerts', v)}
              />
            </div>
          </div>
        )}
      </div>

      {/* Editor Section */}
      <div className="settings-section">
        <button
          className={`section-toggle ${expandedSection === 'editor' ? 'expanded' : ''}`}
          onClick={() => setExpandedSection(expandedSection === 'editor' ? '' : 'editor')}
        >
          <div className="section-icon">✏️</div>
          <span className="section-name">Editor</span>
          <span className="chevron">{expandedSection === 'editor' ? '▼' : '▶'}</span>
        </button>
        {expandedSection === 'editor' && (
          <div className="section-content">
            <div className="setting-row">
              <div className="setting-info">
                <h4>Auto-Save</h4>
                <p>Automatically save changes</p>
              </div>
              <Toggle
                value={settings.editor.autoSave}
                onChange={(v) => updateSetting('editor', 'autoSave', v)}
              />
            </div>
            {settings.editor.autoSave && (
              <div className="setting-row">
                <div className="setting-info">
                  <h4>Auto-Save Interval</h4>
                  <p>Seconds between saves</p>
                </div>
                <select
                  value={settings.editor.autoSaveInterval}
                  onChange={(e) => updateSetting('editor', 'autoSaveInterval', parseInt(e.target.value))}
                  className="setting-select"
                >
                  <option value={15}>15 seconds</option>
                  <option value={30}>30 seconds</option>
                  <option value={60}>1 minute</option>
                  <option value={120}>2 minutes</option>
                </select>
              </div>
            )}
            <div className="setting-row">
              <div className="setting-info">
                <h4>Word Count</h4>
                <p>Show word count in editor</p>
              </div>
              <Toggle
                value={settings.editor.showWordCount}
                onChange={(v) => updateSetting('editor', 'showWordCount', v)}
              />
            </div>
            <div className="setting-row">
              <div className="setting-info">
                <h4>Spell Check</h4>
                <p>Highlight spelling errors</p>
              </div>
              <Toggle
                value={settings.editor.spellCheck}
                onChange={(v) => updateSetting('editor', 'spellCheck', v)}
              />
            </div>
          </div>
        )}
      </div>

      {/* AI Section */}
      <div className="settings-section">
        <button
          className={`section-toggle ${expandedSection === 'ai' ? 'expanded' : ''}`}
          onClick={() => setExpandedSection(expandedSection === 'ai' ? '' : 'ai')}
        >
          <div className="section-icon">✨</div>
          <span className="section-name">AI Generation</span>
          <span className="chevron">{expandedSection === 'ai' ? '▼' : '▶'}</span>
        </button>
        {expandedSection === 'ai' && (
          <div className="section-content">
            <div className="setting-row">
              <div className="setting-info">
                <h4>Generation Mode</h4>
                <p>Balance speed vs detail</p>
              </div>
              <select
                value={settings.ai.defaultModel}
                onChange={(e) => updateSetting('ai', 'defaultModel', e.target.value)}
                className="setting-select"
              >
                <option value="fast">Fast (Less detailed)</option>
                <option value="balanced">Balanced</option>
                <option value="detailed">Detailed (Slower)</option>
              </select>
            </div>
            <div className="setting-row">
              <div className="setting-info">
                <h4>Include Examples</h4>
                <p>Add examples to generated content</p>
              </div>
              <Toggle
                value={settings.ai.includeExamples}
                onChange={(v) => updateSetting('ai', 'includeExamples', v)}
              />
            </div>
            <div className="setting-row">
              <div className="setting-info">
                <h4>Auto-Generate Assessments</h4>
                <p>Create quizzes for each module</p>
              </div>
              <Toggle
                value={settings.ai.generateAssessments}
                onChange={(v) => updateSetting('ai', 'generateAssessments', v)}
              />
            </div>
          </div>
        )}
      </div>

      {/* Display Section */}
      <div className="settings-section">
        <button
          className={`section-toggle ${expandedSection === 'display' ? 'expanded' : ''}`}
          onClick={() => setExpandedSection(expandedSection === 'display' ? '' : 'display')}
        >
          <div className="section-icon">🎨</div>
          <span className="section-name">Display</span>
          <span className="chevron">{expandedSection === 'display' ? '▼' : '▶'}</span>
        </button>
        {expandedSection === 'display' && (
          <div className="section-content">
            <div className="setting-row">
              <div className="setting-info">
                <h4>Theme</h4>
                <p>Color scheme preference</p>
              </div>
              <select
                value={settings.display.theme}
                onChange={(e) => updateSetting('display', 'theme', e.target.value)}
                className="setting-select"
              >
                <option value="light">Light</option>
                <option value="dark">Dark</option>
                <option value="system">System</option>
              </select>
            </div>
            <div className="setting-row">
              <div className="setting-info">
                <h4>Compact Mode</h4>
                <p>Reduce spacing and padding</p>
              </div>
              <Toggle
                value={settings.display.compactMode}
                onChange={(v) => updateSetting('display', 'compactMode', v)}
              />
            </div>
            <div className="setting-row">
              <div className="setting-info">
                <h4>Show Tutorials</h4>
                <p>Display helpful tips</p>
              </div>
              <Toggle
                value={settings.display.showTutorials}
                onChange={(v) => updateSetting('display', 'showTutorials', v)}
              />
            </div>
          </div>
        )}
      </div>

      {/* Account Actions */}
      <div className="settings-actions">
        <button className="settings-action">
          <span className="action-icon">📤</span>
          <span>Export Data</span>
        </button>
        <button className="settings-action">
          <span className="action-icon">🔑</span>
          <span>Change Password</span>
        </button>
        <button className="settings-action danger">
          <span className="action-icon">🗑️</span>
          <span>Delete Account</span>
        </button>
      </div>
    </div>
  );
};

// ============================================
// HELP & SUPPORT SCREEN
// ============================================

const HelpScreen = ({ onBack }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedFaq, setExpandedFaq] = useState(null);

  const faqs = [
    {
      id: 1,
      question: 'How do I create a new training?',
      answer: 'From the Dashboard, tap "New Training" to create manually, or "AI Generate" to have AI create a training structure for you. You can also tap the + button on the Trainings list.',
    },
    {
      id: 2,
      question: 'What is the Knowledge Base?',
      answer: 'The Knowledge Base stores documents, URLs, and text snippets that provide context for AI-generated content. Add relevant materials to improve the quality of generated trainings.',
    },
    {
      id: 3,
      question: 'How does the review workflow work?',
      answer: 'Trainings progress through: Draft → In Review → Approved → Published. Submit for review when ready, and reviewers can approve or request changes.',
    },
    {
      id: 4,
      question: 'Can I collaborate with others?',
      answer: 'Yes! Open a training and tap the Share button to invite collaborators. You can assign different roles: Viewer, Editor, or Reviewer.',
    },
    {
      id: 5,
      question: 'How do I add assessments?',
      answer: 'When editing a training, add a Task and select "Assessment" as the type. You can create multiple choice, true/false, matching, and other question types.',
    },
    {
      id: 6,
      question: 'What file types are supported?',
      answer: 'For Knowledge Base: PDF, DOCX, TXT, and MD files. For content: Videos (YouTube, Vimeo URLs), audio files, and embedded content.',
    },
    {
      id: 7,
      question: 'How do I restore a previous version?',
      answer: 'Open the training editor, tap "History" in the action bar, then select a previous version to preview or restore.',
    },
    {
      id: 8,
      question: 'Can I reorder modules and tasks?',
      answer: 'Yes, use the drag handle (⋮⋮) on the left side of any module, topic, or task to drag and drop it to a new position.',
    },
  ];

  const filteredFaqs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const quickLinks = [
    { icon: '📚', title: 'Getting Started Guide', subtitle: 'Learn the basics' },
    { icon: '🎥', title: 'Video Tutorials', subtitle: '15 short videos' },
    { icon: '📖', title: 'Documentation', subtitle: 'Full reference' },
    { icon: '💬', title: 'Community Forum', subtitle: 'Ask questions' },
  ];

  return (
    <div className="screen help-screen">
      <div className="help-header">
        <h2>Help & Support</h2>
        <p>Find answers and get assistance</p>
      </div>

      <div className="help-search">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          placeholder="Search for help..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        {searchQuery && (
          <button className="clear-btn" onClick={() => setSearchQuery('')}>
            ✕
          </button>
        )}
      </div>

      <div className="quick-links">
        <h3>Quick Links</h3>
        <div className="links-grid">
          {quickLinks.map((link, i) => (
            <button key={i} className="quick-link">
              <span className="link-icon">{link.icon}</span>
              <div className="link-info">
                <h4>{link.title}</h4>
                <span>{link.subtitle}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="faq-section">
        <h3>Frequently Asked Questions</h3>
        <div className="faq-list">
          {filteredFaqs.map((faq) => (
            <div key={faq.id} className="faq-item">
              <button
                className={`faq-question ${expandedFaq === faq.id ? 'expanded' : ''}`}
                onClick={() => setExpandedFaq(expandedFaq === faq.id ? null : faq.id)}
              >
                <span>{faq.question}</span>
                <span className="faq-chevron">{expandedFaq === faq.id ? '▼' : '▶'}</span>
              </button>
              {expandedFaq === faq.id && (
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
        {filteredFaqs.length === 0 && (
          <div className="no-results">
            <p>No matching questions found.</p>
            <p>Try different keywords or contact support.</p>
          </div>
        )}
      </div>

      <div className="contact-support">
        <h3>Still need help?</h3>
        <div className="support-options">
          <button className="support-btn primary">
            <span className="btn-icon">💬</span>
            <span>Chat with Support</span>
          </button>
          <button className="support-btn secondary">
            <span className="btn-icon">📧</span>
            <span>Email Support</span>
          </button>
        </div>
      </div>
    </div>
  );
};

// ============================================
// ANALYTICS / INSIGHTS SCREEN
// ============================================

const AnalyticsScreen = ({ onNavigate }) => {
  const [timeRange, setTimeRange] = useState('30d');

  const stats = {
    totalTrainings: 12,
    published: 8,
    inProgress: 3,
    avgCompletionTime: '4.2 days',
    aiGenerated: 5,
    reviewsPending: 2,
  };

  const activityData = [
    { date: 'Jan 5', trainings: 2, tasks: 12 },
    { date: 'Jan 6', trainings: 1, tasks: 8 },
    { date: 'Jan 7', trainings: 0, tasks: 5 },
    { date: 'Jan 8', trainings: 3, tasks: 18 },
    { date: 'Jan 9', trainings: 1, tasks: 9 },
    { date: 'Jan 10', trainings: 2, tasks: 14 },
    { date: 'Jan 11', trainings: 1, tasks: 7 },
  ];

  const recentActivity = [
    { type: 'publish', title: 'New Employee Onboarding', time: '2 hours ago', icon: '🚀' },
    { type: 'create', title: 'GitHub Fundamentals', time: '5 hours ago', icon: '✨' },
    { type: 'review', title: 'Data Security Essentials', time: '1 day ago', icon: '👀' },
    { type: 'edit', title: 'Customer Service Excellence', time: '2 days ago', icon: '✏️' },
    { type: 'ai', title: 'Project Management Basics', time: '3 days ago', icon: '🤖' },
  ];

  const maxTasks = Math.max(...activityData.map((d) => d.tasks));

  return (
    <div className="screen analytics-screen">
      <div className="analytics-header">
        <h2>Analytics</h2>
        <select
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value)}
          className="time-select"
        >
          <option value="7d">Last 7 days</option>
          <option value="30d">Last 30 days</option>
          <option value="90d">Last 90 days</option>
          <option value="all">All time</option>
        </select>
      </div>

      <div className="analytics-stats">
        <div className="analytics-stat primary">
          <span className="stat-value">{stats.totalTrainings}</span>
          <span className="stat-label">Total Trainings</span>
        </div>
        <div className="analytics-stat success">
          <span className="stat-value">{stats.published}</span>
          <span className="stat-label">Published</span>
        </div>
        <div className="analytics-stat warning">
          <span className="stat-value">{stats.inProgress}</span>
          <span className="stat-label">In Progress</span>
        </div>
      </div>

      <div className="analytics-card">
        <h3>Activity Chart</h3>
        <div className="chart-container">
          <div className="bar-chart">
            {activityData.map((day, i) => (
              <div key={i} className="chart-bar-group">
                <div
                  className="chart-bar"
                  style={{ height: `${(day.tasks / maxTasks) * 100}%` }}
                >
                  <span className="bar-value">{day.tasks}</span>
                </div>
                <span className="bar-label">{day.date.split(' ')[1]}</span>
              </div>
            ))}
          </div>
          <div className="chart-legend">
            <span className="legend-item">
              <span className="legend-dot primary"></span> Tasks Created
            </span>
          </div>
        </div>
      </div>

      <div className="analytics-card">
        <h3>Quick Stats</h3>
        <div className="quick-stats-grid">
          <div className="quick-stat">
            <span className="qs-icon">⏱️</span>
            <div className="qs-info">
              <span className="qs-value">{stats.avgCompletionTime}</span>
              <span className="qs-label">Avg. Completion</span>
            </div>
          </div>
          <div className="quick-stat">
            <span className="qs-icon">🤖</span>
            <div className="qs-info">
              <span className="qs-value">{stats.aiGenerated}</span>
              <span className="qs-label">AI Generated</span>
            </div>
          </div>
          <div className="quick-stat">
            <span className="qs-icon">📝</span>
            <div className="qs-info">
              <span className="qs-value">{stats.reviewsPending}</span>
              <span className="qs-label">Pending Reviews</span>
            </div>
          </div>
        </div>
      </div>

      <div className="analytics-card">
        <div className="card-header-row">
          <h3>Recent Activity</h3>
          <button className="view-all-btn">View All</button>
        </div>
        <div className="activity-list">
          {recentActivity.map((activity, i) => (
            <div key={i} className="activity-item">
              <span className="activity-icon">{activity.icon}</span>
              <div className="activity-info">
                <h4>{activity.title}</h4>
                <span>{activity.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ============================================
// TRAINING PREVIEW SCREEN
// ============================================

const TrainingPreviewScreen = ({ trainingId, onBack }) => {
  const [currentModule, setCurrentModule] = useState(0);
  const [currentTask, setCurrentTask] = useState(0);

  const training = {
    title: 'GitHub Fundamentals',
    modules: [
      {
        title: 'Getting Started with Git',
        tasks: [
          { type: 'video', title: 'Introduction Video', duration: '5:32' },
          { type: 'document', title: 'Key Concepts', readTime: '8 min' },
          { type: 'assessment', title: 'Knowledge Check', questions: 5 },
        ],
      },
      {
        title: 'Basic Git Commands',
        tasks: [
          { type: 'document', title: 'Command Reference', readTime: '12 min' },
          { type: 'video', title: 'Hands-on Demo', duration: '10:15' },
        ],
      },
    ],
  };

  const currentModuleData = training.modules[currentModule];
  const currentTaskData = currentModuleData?.tasks[currentTask];

  return (
    <div className="screen preview-screen">
      <div className="preview-header">
        <div className="preview-nav">
          <button className="preview-back" onClick={onBack}>
            ← Back to Editor
          </button>
          <span className="preview-badge">Preview Mode</span>
        </div>
        <h2>{training.title}</h2>
      </div>

      <div className="preview-progress">
        <div className="progress-info">
          <span>Module {currentModule + 1} of {training.modules.length}</span>
          <span>Task {currentTask + 1} of {currentModuleData.tasks.length}</span>
        </div>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{
              width: `${((currentModule * 3 + currentTask + 1) / (training.modules.length * 3)) * 100}%`,
            }}
          />
        </div>
      </div>

      <div className="preview-content">
        <div className="module-title">
          <span className="module-badge">Module {currentModule + 1}</span>
          <h3>{currentModuleData.title}</h3>
        </div>

        <div className="task-content">
          {currentTaskData.type === 'video' && (
            <div className="video-preview">
              <div className="video-placeholder">
                <span className="play-icon">▶</span>
                <span className="video-title">{currentTaskData.title}</span>
                <span className="video-duration">{currentTaskData.duration}</span>
              </div>
            </div>
          )}

          {currentTaskData.type === 'document' && (
            <div className="document-preview">
              <h4>{currentTaskData.title}</h4>
              <p className="read-time">📖 {currentTaskData.readTime} read</p>
              <div className="document-content">
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
                  tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
                  veniam, quis nostrud exercitation ullamco laboris.
                </p>
                <p>
                  Duis aute irure dolor in reprehenderit in voluptate velit esse cillum
                  dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non
                  proident.
                </p>
              </div>
            </div>
          )}

          {currentTaskData.type === 'assessment' && (
            <div className="assessment-preview">
              <h4>{currentTaskData.title}</h4>
              <p className="question-count">📝 {currentTaskData.questions} questions</p>
              <div className="sample-question">
                <p className="question-text">1. What is the primary purpose of version control?</p>
                <div className="answer-options">
                  <label className="answer-option">
                    <input type="radio" name="q1" />
                    <span>To make code run faster</span>
                  </label>
                  <label className="answer-option">
                    <input type="radio" name="q1" />
                    <span>To track changes and collaborate</span>
                  </label>
                  <label className="answer-option">
                    <input type="radio" name="q1" />
                    <span>To compress files</span>
                  </label>
                  <label className="answer-option">
                    <input type="radio" name="q1" />
                    <span>To encrypt data</span>
                  </label>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="preview-navigation">
        <button
          className="nav-btn prev"
          disabled={currentModule === 0 && currentTask === 0}
          onClick={() => {
            if (currentTask > 0) {
              setCurrentTask(currentTask - 1);
            } else if (currentModule > 0) {
              setCurrentModule(currentModule - 1);
              setCurrentTask(training.modules[currentModule - 1].tasks.length - 1);
            }
          }}
        >
          ← Previous
        </button>
        <button
          className="nav-btn next"
          onClick={() => {
            if (currentTask < currentModuleData.tasks.length - 1) {
              setCurrentTask(currentTask + 1);
            } else if (currentModule < training.modules.length - 1) {
              setCurrentModule(currentModule + 1);
              setCurrentTask(0);
            }
          }}
        >
          Next →
        </button>
      </div>
    </div>
  );
};

// ============================================
// CLONE TRAINING MODAL
// ============================================

const CloneTrainingModal = ({ training, isOpen, onClose, onClone }) => {
  const [newTitle, setNewTitle] = useState(training ? `${training.title} (Copy)` : '');
  const [includeCollaborators, setIncludeCollaborators] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal modal-md" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Clone Training</h3>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="modal-content">
          <p className="modal-description">
            Create a copy of "{training?.title}" with all modules, topics, and tasks.
          </p>

          <div className="form-group">
            <label>New Training Title</label>
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Enter title..."
            />
          </div>

          <div className="clone-options">
            <h4>Clone Options</h4>
            <label className="checkbox-option">
              <input type="checkbox" checked disabled />
              <span>Copy all modules and tasks</span>
            </label>
            <label className="checkbox-option">
              <input type="checkbox" checked disabled />
              <span>Copy assessment questions</span>
            </label>
            <label className="checkbox-option">
              <input
                type="checkbox"
                checked={includeCollaborators}
                onChange={(e) => setIncludeCollaborators(e.target.checked)}
              />
              <span>Include collaborators</span>
            </label>
          </div>

          <div className="clone-info">
            <span className="info-icon">ℹ️</span>
            <p>The cloned training will start as a Draft with version 1.</p>
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn-secondary" onClick={onClose}>Cancel</button>
          <button
            className="btn-primary"
            onClick={() => {
              onClone({ ...training, title: newTitle, includeCollaborators });
              onClose();
            }}
            disabled={!newTitle.trim()}
          >
            Clone Training
          </button>
        </div>
      </div>
    </div>
  );
};

// ============================================
// BULK ACTIONS BAR
// ============================================

const BulkActionsBar = ({ selectedCount, onClearSelection, onAction }) => {
  if (selectedCount === 0) return null;

  return (
    <div className="bulk-actions-bar">
      <div className="selection-info">
        <span className="selection-count">{selectedCount}</span>
        <span>selected</span>
        <button className="clear-selection" onClick={onClearSelection}>
          Clear
        </button>
      </div>
      <div className="bulk-buttons">
        <button onClick={() => onAction('archive')}>
          <span>📦</span> Archive
        </button>
        <button onClick={() => onAction('export')}>
          <span>📤</span> Export
        </button>
        <button className="danger" onClick={() => onAction('delete')}>
          <span>🗑️</span> Delete
        </button>
      </div>
    </div>
  );
};

// ============================================
// ONBOARDING / TUTORIAL OVERLAY
// ============================================

const OnboardingOverlay = ({ step, onNext, onSkip, onComplete }) => {
  const steps = [
    {
      title: 'Welcome to Training Authoring! 👋',
      description: 'Let us show you around. This quick tour will help you get started.',
      target: null,
    },
    {
      title: 'Create Trainings',
      description: 'Tap "New Training" to start from scratch, or use AI to generate content automatically.',
      target: 'quick-actions',
    },
    {
      title: 'Organize Your Content',
      description: 'Structure trainings with Modules, Topics (Stickies), and Tasks. Drag and drop to reorder.',
      target: 'module-tree',
    },
    {
      title: 'AI-Powered Generation',
      description: 'Describe what you want to teach, and AI will create a complete training structure.',
      target: 'ai-tab',
    },
    {
      title: 'Knowledge Base',
      description: 'Upload documents and URLs to give AI context for better content generation.',
      target: 'kb-tab',
    },
    {
      title: 'You\'re All Set! 🎉',
      description: 'Start creating your first training. We\'re here to help if you need anything.',
      target: null,
    },
  ];

  const currentStep = steps[step];
  const isLastStep = step === steps.length - 1;

  return (
    <div className="onboarding-overlay">
      <div className="onboarding-card">
        <div className="step-indicator">
          {steps.map((_, i) => (
            <div key={i} className={`step-dot ${i === step ? 'active' : i < step ? 'completed' : ''}`} />
          ))}
        </div>
        <h3>{currentStep.title}</h3>
        <p>{currentStep.description}</p>
        <div className="onboarding-actions">
          {!isLastStep && (
            <button className="skip-btn" onClick={onSkip}>
              Skip Tour
            </button>
          )}
          <button className="next-btn" onClick={isLastStep ? onComplete : onNext}>
            {isLastStep ? 'Get Started' : 'Next'}
          </button>
        </div>
      </div>
    </div>
  );
};

// ============================================
// EXPORT STYLES
// ============================================

const additionalStyles = `
  /* Settings Screen */
  .settings-screen { padding-bottom: 100px; }
  .settings-header { margin-bottom: 24px; }
  .settings-header h2 { font-size: 24px; font-weight: 700; margin-bottom: 4px; }
  .settings-header p { color: #64748b; font-size: 14px; }
  
  .settings-section { background: white; border-radius: 16px; margin-bottom: 12px; overflow: hidden; border: 1px solid #e2e8f0; }
  .section-toggle { display: flex; align-items: center; gap: 12px; width: 100%; padding: 16px; background: none; border: none; cursor: pointer; }
  .section-icon { font-size: 20px; }
  .section-name { flex: 1; text-align: left; font-size: 16px; font-weight: 600; }
  .chevron { color: #94a3b8; font-size: 12px; }
  
  .section-content { padding: 0 16px 16px; border-top: 1px solid #e2e8f0; }
  .setting-row { display: flex; justify-content: space-between; align-items: center; padding: 14px 0; border-bottom: 1px solid #f1f5f9; }
  .setting-row:last-child { border-bottom: none; }
  .setting-info h4 { font-size: 14px; font-weight: 500; margin-bottom: 2px; }
  .setting-info p { font-size: 12px; color: #64748b; }
  
  .settings-toggle { width: 52px; height: 32px; background: #d1d5db; border: none; border-radius: 16px; position: relative; cursor: pointer; transition: background 0.2s; }
  .settings-toggle.active { background: #2563eb; }
  .settings-toggle .toggle-thumb { width: 28px; height: 28px; background: white; border-radius: 50%; position: absolute; top: 2px; left: 2px; transition: transform 0.2s; box-shadow: 0 2px 4px rgba(0,0,0,0.2); }
  .settings-toggle.active .toggle-thumb { transform: translateX(20px); }
  
  .setting-select { padding: 8px 12px; border: 1px solid #e2e8f0; border-radius: 8px; font-size: 14px; background: white; }
  
  .settings-actions { margin-top: 24px; }
  .settings-action { display: flex; align-items: center; gap: 12px; width: 100%; padding: 16px; background: white; border: 1px solid #e2e8f0; border-radius: 12px; margin-bottom: 8px; font-size: 15px; cursor: pointer; }
  .settings-action.danger { color: #dc2626; }
  .action-icon { font-size: 18px; }
  
  /* Help Screen */
  .help-screen { padding-bottom: 100px; }
  .help-header { margin-bottom: 20px; }
  .help-header h2 { font-size: 24px; font-weight: 700; margin-bottom: 4px; }
  .help-header p { color: #64748b; font-size: 14px; }
  
  .help-search { display: flex; align-items: center; gap: 10px; padding: 14px 16px; background: white; border: 1px solid #e2e8f0; border-radius: 12px; margin-bottom: 20px; }
  .help-search .search-icon { font-size: 18px; }
  .help-search input { flex: 1; border: none; outline: none; font-size: 15px; }
  .help-search .clear-btn { background: none; border: none; color: #94a3b8; font-size: 16px; cursor: pointer; }
  
  .quick-links { margin-bottom: 24px; }
  .quick-links h3 { font-size: 16px; font-weight: 600; margin-bottom: 12px; }
  .links-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }
  .quick-link { display: flex; align-items: center; gap: 10px; padding: 14px; background: white; border: 1px solid #e2e8f0; border-radius: 12px; cursor: pointer; text-align: left; }
  .quick-link:active { background: #f8fafc; }
  .link-icon { font-size: 24px; }
  .link-info h4 { font-size: 13px; font-weight: 600; margin-bottom: 2px; }
  .link-info span { font-size: 11px; color: #64748b; }
  
  .faq-section h3 { font-size: 16px; font-weight: 600; margin-bottom: 12px; }
  .faq-list { background: white; border-radius: 16px; border: 1px solid #e2e8f0; overflow: hidden; }
  .faq-item { border-bottom: 1px solid #e2e8f0; }
  .faq-item:last-child { border-bottom: none; }
  .faq-question { display: flex; justify-content: space-between; align-items: center; width: 100%; padding: 16px; background: none; border: none; cursor: pointer; text-align: left; font-size: 14px; font-weight: 500; }
  .faq-chevron { color: #94a3b8; font-size: 12px; }
  .faq-answer { padding: 0 16px 16px; color: #64748b; font-size: 14px; line-height: 1.6; }
  .no-results { padding: 32px; text-align: center; color: #64748b; }
  
  .contact-support { margin-top: 24px; background: white; border-radius: 16px; padding: 20px; border: 1px solid #e2e8f0; }
  .contact-support h3 { font-size: 16px; font-weight: 600; margin-bottom: 12px; }
  .support-options { display: flex; gap: 10px; }
  .support-btn { flex: 1; display: flex; align-items: center; justify-content: center; gap: 8px; padding: 14px; border-radius: 12px; font-size: 14px; font-weight: 600; cursor: pointer; }
  .support-btn.primary { background: #2563eb; color: white; border: none; }
  .support-btn.secondary { background: white; color: #374151; border: 1px solid #e2e8f0; }
  
  /* Analytics Screen */
  .analytics-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
  .analytics-header h2 { font-size: 24px; font-weight: 700; }
  .time-select { padding: 8px 12px; border: 1px solid #e2e8f0; border-radius: 8px; font-size: 14px; background: white; }
  
  .analytics-stats { display: flex; gap: 10px; margin-bottom: 20px; }
  .analytics-stat { flex: 1; background: white; border-radius: 12px; padding: 16px; text-align: center; border: 1px solid #e2e8f0; }
  .analytics-stat .stat-value { font-size: 28px; font-weight: 700; display: block; }
  .analytics-stat .stat-label { font-size: 12px; color: #64748b; }
  .analytics-stat.primary .stat-value { color: #2563eb; }
  .analytics-stat.success .stat-value { color: #10b981; }
  .analytics-stat.warning .stat-value { color: #f59e0b; }
  
  .analytics-card { background: white; border-radius: 16px; padding: 20px; margin-bottom: 16px; border: 1px solid #e2e8f0; }
  .analytics-card h3 { font-size: 16px; font-weight: 600; margin-bottom: 16px; }
  .card-header-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
  .card-header-row h3 { margin-bottom: 0; }
  .view-all-btn { background: none; border: none; color: #2563eb; font-size: 13px; font-weight: 600; cursor: pointer; }
  
  .bar-chart { display: flex; align-items: flex-end; gap: 8px; height: 120px; padding: 0 8px; }
  .chart-bar-group { flex: 1; display: flex; flex-direction: column; align-items: center; }
  .chart-bar { width: 100%; background: linear-gradient(180deg, #3b82f6, #2563eb); border-radius: 4px 4px 0 0; min-height: 4px; position: relative; transition: height 0.3s; }
  .bar-value { position: absolute; top: -20px; left: 50%; transform: translateX(-50%); font-size: 11px; font-weight: 600; color: #374151; }
  .bar-label { font-size: 11px; color: #64748b; margin-top: 8px; }
  .chart-legend { display: flex; justify-content: center; gap: 16px; margin-top: 16px; padding-top: 12px; border-top: 1px solid #f1f5f9; }
  .legend-item { display: flex; align-items: center; gap: 6px; font-size: 12px; color: #64748b; }
  .legend-dot { width: 8px; height: 8px; border-radius: 50%; }
  .legend-dot.primary { background: #2563eb; }
  
  .quick-stats-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
  .quick-stat { display: flex; align-items: center; gap: 10px; padding: 12px; background: #f8fafc; border-radius: 10px; }
  .qs-icon { font-size: 20px; }
  .qs-value { font-size: 18px; font-weight: 700; display: block; }
  .qs-label { font-size: 11px; color: #64748b; }
  
  .activity-list { display: flex; flex-direction: column; }
  .activity-item { display: flex; align-items: center; gap: 12px; padding: 12px 0; border-bottom: 1px solid #f1f5f9; }
  .activity-item:last-child { border-bottom: none; }
  .activity-icon { font-size: 20px; }
  .activity-info h4 { font-size: 14px; font-weight: 500; margin-bottom: 2px; }
  .activity-info span { font-size: 12px; color: #64748b; }
  
  /* Preview Screen */
  .preview-screen { background: #1e293b; min-height: 100vh; color: white; }
  .preview-header { padding: 16px; border-bottom: 1px solid #334155; }
  .preview-nav { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
  .preview-back { background: none; border: none; color: #94a3b8; font-size: 14px; cursor: pointer; }
  .preview-badge { background: #f59e0b; color: #78350f; padding: 4px 10px; border-radius: 20px; font-size: 11px; font-weight: 600; }
  .preview-header h2 { font-size: 20px; font-weight: 700; }
  
  .preview-progress { padding: 16px; border-bottom: 1px solid #334155; }
  .progress-info { display: flex; justify-content: space-between; font-size: 12px; color: #94a3b8; margin-bottom: 8px; }
  .preview-progress .progress-bar { background: #334155; }
  .preview-progress .progress-fill { background: #3b82f6; }
  
  .preview-content { padding: 20px; }
  .module-title { margin-bottom: 20px; }
  .module-badge { background: #334155; color: #94a3b8; padding: 4px 10px; border-radius: 6px; font-size: 11px; font-weight: 600; margin-bottom: 8px; display: inline-block; }
  .module-title h3 { font-size: 18px; font-weight: 600; }
  
  .video-preview { background: #0f172a; border-radius: 12px; overflow: hidden; }
  .video-placeholder { height: 200px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; }
  .play-icon { width: 60px; height: 60px; background: rgba(255,255,255,0.1); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 24px; }
  .video-title { font-size: 14px; font-weight: 500; }
  .video-duration { font-size: 12px; color: #94a3b8; }
  
  .document-preview { background: white; color: #1e293b; border-radius: 12px; padding: 20px; }
  .document-preview h4 { font-size: 18px; font-weight: 600; margin-bottom: 8px; }
  .read-time { font-size: 13px; color: #64748b; margin-bottom: 16px; }
  .document-content p { font-size: 15px; line-height: 1.7; margin-bottom: 12px; color: #374151; }
  
  .assessment-preview { background: white; color: #1e293b; border-radius: 12px; padding: 20px; }
  .assessment-preview h4 { font-size: 18px; font-weight: 600; margin-bottom: 8px; }
  .question-count { font-size: 13px; color: #64748b; margin-bottom: 20px; }
  .sample-question { background: #f8fafc; border-radius: 10px; padding: 16px; }
  .question-text { font-size: 15px; font-weight: 500; margin-bottom: 16px; }
  .answer-options { display: flex; flex-direction: column; gap: 10px; }
  .answer-option { display: flex; align-items: center; gap: 10px; padding: 12px; background: white; border-radius: 8px; cursor: pointer; font-size: 14px; }
  .answer-option input { width: 18px; height: 18px; }
  
  .preview-navigation { display: flex; gap: 12px; padding: 20px; position: fixed; bottom: 0; left: 0; right: 0; background: #1e293b; border-top: 1px solid #334155; }
  .nav-btn { flex: 1; padding: 14px; border-radius: 12px; font-size: 15px; font-weight: 600; cursor: pointer; }
  .nav-btn.prev { background: #334155; color: white; border: none; }
  .nav-btn.next { background: #2563eb; color: white; border: none; }
  .nav-btn:disabled { opacity: 0.5; cursor: not-allowed; }
  
  /* Clone Modal */
  .modal-md { max-width: 440px; }
  .modal-description { color: #64748b; font-size: 14px; margin-bottom: 20px; line-height: 1.5; }
  .clone-options { margin: 20px 0; padding: 16px; background: #f8fafc; border-radius: 12px; }
  .clone-options h4 { font-size: 14px; font-weight: 600; margin-bottom: 12px; }
  .checkbox-option { display: flex; align-items: center; gap: 10px; padding: 8px 0; font-size: 14px; cursor: pointer; }
  .checkbox-option input { width: 18px; height: 18px; }
  .checkbox-option input:disabled + span { color: #94a3b8; }
  .clone-info { display: flex; gap: 10px; padding: 12px; background: #eff6ff; border-radius: 10px; }
  .clone-info .info-icon { font-size: 16px; }
  .clone-info p { font-size: 13px; color: #1e40af; }
  .modal-footer { display: flex; gap: 12px; padding: 16px 20px; border-top: 1px solid #e2e8f0; }
  .modal-footer button { flex: 1; padding: 12px; border-radius: 10px; font-size: 15px; font-weight: 600; cursor: pointer; }
  .modal-footer .btn-secondary { background: white; border: 1px solid #e2e8f0; color: #64748b; }
  .modal-footer .btn-primary { background: #2563eb; border: none; color: white; }
  .modal-footer .btn-primary:disabled { background: #94a3b8; }
  
  /* Bulk Actions Bar */
  .bulk-actions-bar { position: fixed; bottom: 80px; left: 16px; right: 16px; background: #1e293b; color: white; border-radius: 16px; padding: 12px 16px; display: flex; justify-content: space-between; align-items: center; box-shadow: 0 4px 20px rgba(0,0,0,0.2); z-index: 50; animation: slideUp 0.3s ease; }
  .selection-info { display: flex; align-items: center; gap: 8px; font-size: 14px; }
  .selection-count { background: #2563eb; padding: 4px 10px; border-radius: 20px; font-weight: 600; }
  .clear-selection { background: none; border: none; color: #94a3b8; font-size: 13px; cursor: pointer; margin-left: 8px; }
  .bulk-buttons { display: flex; gap: 8px; }
  .bulk-buttons button { background: #334155; border: none; color: white; padding: 8px 12px; border-radius: 8px; font-size: 13px; cursor: pointer; display: flex; align-items: center; gap: 6px; }
  .bulk-buttons button.danger { background: #dc2626; }
  
  /* Onboarding Overlay */
  .onboarding-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.8); display: flex; align-items: center; justify-content: center; padding: 20px; z-index: 500; }
  .onboarding-card { background: white; border-radius: 20px; padding: 32px 24px; max-width: 340px; text-align: center; animation: scaleIn 0.3s ease; }
  .step-indicator { display: flex; justify-content: center; gap: 6px; margin-bottom: 24px; }
  .step-dot { width: 8px; height: 8px; border-radius: 50%; background: #e2e8f0; }
  .step-dot.active { background: #2563eb; width: 24px; border-radius: 4px; }
  .step-dot.completed { background: #10b981; }
  .onboarding-card h3 { font-size: 20px; font-weight: 700; margin-bottom: 12px; }
  .onboarding-card p { font-size: 15px; color: #64748b; line-height: 1.6; margin-bottom: 24px; }
  .onboarding-actions { display: flex; gap: 12px; }
  .skip-btn { flex: 1; padding: 14px; background: none; border: 1px solid #e2e8f0; border-radius: 12px; color: #64748b; font-size: 15px; font-weight: 600; cursor: pointer; }
  .next-btn { flex: 1; padding: 14px; background: #2563eb; border: none; border-radius: 12px; color: white; font-size: 15px; font-weight: 600; cursor: pointer; }
`;

export {
  SettingsScreen,
  HelpScreen,
  AnalyticsScreen,
  TrainingPreviewScreen,
  CloneTrainingModal,
  BulkActionsBar,
  OnboardingOverlay,
  additionalStyles,
};
