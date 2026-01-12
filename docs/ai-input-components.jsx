import React, { useState, useRef, useEffect } from 'react';

// ============================================
// AI-ASSISTED INPUT COMPONENTS
// These components add AI suggestion capabilities
// to any text input in the application
// ============================================

// ============================================
// AI SPARKLE BUTTON
// ============================================

const AISparkleButton = ({ 
  onClick, 
  isLoading = false, 
  size = 'md',
  disabled = false 
}) => {
  const sizeClasses = {
    sm: { width: 18, height: 18 },
    md: { width: 22, height: 22 },
    lg: { width: 26, height: 26 },
  };

  return (
    <button
      type="button"
      className={`ai-sparkle-btn ${isLoading ? 'loading' : ''}`}
      onClick={onClick}
      disabled={disabled || isLoading}
      title="Get AI suggestions (Ctrl+J)"
    >
      <svg 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2"
        width={sizeClasses[size].width}
        height={sizeClasses[size].height}
        className={isLoading ? 'spinning' : ''}
      >
        <path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z" />
        <path d="M19 13l1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3z" />
      </svg>
    </button>
  );
};

// ============================================
// AI SUGGESTIONS POPOVER
// ============================================

const AISuggestionsPopover = ({
  isOpen,
  suggestions = [],
  isLoading = false,
  onSelect,
  onGenerateMore,
  onCustomPrompt,
  onClose,
}) => {
  const popoverRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target)) {
        onClose();
      }
    };
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscape);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div ref={popoverRef} className="ai-suggestions-popover">
      <div className="popover-header">
        <span className="popover-title">✨ AI Suggestions</span>
        <button className="popover-close" onClick={onClose}>✕</button>
      </div>

      <div className="popover-content">
        {isLoading ? (
          <div className="suggestions-loading">
            <div className="skeleton-line" />
            <div className="skeleton-line" style={{ width: '80%' }} />
            <div className="skeleton-line" style={{ width: '90%' }} />
          </div>
        ) : suggestions.length === 0 ? (
          <div className="no-suggestions">
            <p>No suggestions available</p>
            <button onClick={onGenerateMore}>Try again</button>
          </div>
        ) : (
          <div className="suggestions-list">
            {suggestions.map((suggestion, index) => (
              <button
                key={index}
                className="suggestion-item"
                onClick={() => onSelect(suggestion)}
              >
                <span className="suggestion-bullet">○</span>
                <span className="suggestion-text">{suggestion}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="popover-footer">
        <button className="footer-btn" onClick={onGenerateMore} disabled={isLoading}>
          ✨ More
        </button>
        <button className="footer-btn" onClick={onCustomPrompt}>
          ✎ Custom Prompt
        </button>
      </div>
    </div>
  );
};

// ============================================
// AI INPUT (Text Input with AI)
// ============================================

const AIInput = ({
  label,
  value,
  onChange,
  placeholder,
  fieldType,
  context = {},
  error,
  disabled = false,
  ...props
}) => {
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showCustomPrompt, setShowCustomPrompt] = useState(false);

  const generateSuggestions = async () => {
    setIsLoading(true);
    setShowSuggestions(true);
    
    // Simulate API call - replace with actual endpoint
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const baseTopic = context.trainingTitle || context.moduleTitle || 'the Topic';
    setSuggestions([
      `Introduction to ${baseTopic}`,
      `Getting Started with ${baseTopic}`,
      `Understanding ${baseTopic} Fundamentals`,
    ]);
    setIsLoading(false);
  };

  const handleKeyDown = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'j') {
      e.preventDefault();
      generateSuggestions();
    }
  };

  return (
    <div className="ai-input-container">
      {label && <label className="ai-input-label">{label}</label>}
      <div className={`ai-input-wrapper ${error ? 'has-error' : ''}`}>
        <input
          type="text"
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          className="ai-input-field"
          onKeyDown={handleKeyDown}
          {...props}
        />
        <AISparkleButton
          onClick={generateSuggestions}
          isLoading={isLoading}
          size="sm"
          disabled={disabled}
        />
      </div>
      {error && <span className="ai-input-error">{error}</span>}

      <AISuggestionsPopover
        isOpen={showSuggestions}
        suggestions={suggestions}
        isLoading={isLoading}
        onSelect={(s) => { onChange({ target: { value: s } }); setShowSuggestions(false); }}
        onGenerateMore={generateSuggestions}
        onCustomPrompt={() => { setShowSuggestions(false); setShowCustomPrompt(true); }}
        onClose={() => setShowSuggestions(false)}
      />

      {showCustomPrompt && (
        <AICustomPromptModal
          isOpen={showCustomPrompt}
          fieldType={fieldType}
          currentValue={value}
          onGenerate={(result) => { onChange({ target: { value: result } }); setShowCustomPrompt(false); }}
          onClose={() => setShowCustomPrompt(false)}
        />
      )}
    </div>
  );
};

// ============================================
// AI TEXTAREA (Textarea with AI)
// ============================================

const AITextarea = ({
  label,
  value,
  onChange,
  placeholder,
  fieldType,
  context = {},
  error,
  disabled = false,
  rows = 4,
  maxLength,
  ...props
}) => {
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showCustomPrompt, setShowCustomPrompt] = useState(false);

  const generateSuggestions = async () => {
    setIsLoading(true);
    setShowSuggestions(true);
    
    await new Promise(resolve => setTimeout(resolve, 800));
    
    setSuggestions([
      'This module covers fundamental concepts and provides hands-on exercises for practical learning.',
      'Learn essential skills through step-by-step tutorials and real-world examples.',
      'A comprehensive introduction designed for beginners with no prior experience required.',
    ]);
    setIsLoading(false);
  };

  return (
    <div className="ai-textarea-container">
      {label && <label className="ai-input-label">{label}</label>}
      <div className={`ai-textarea-wrapper ${error ? 'has-error' : ''}`}>
        <textarea
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          rows={rows}
          maxLength={maxLength}
          className="ai-textarea-field"
          {...props}
        />
        <div className="ai-textarea-footer">
          <span className="char-count">
            {value?.length || 0}{maxLength ? ` / ${maxLength}` : ''}
          </span>
          <AISparkleButton
            onClick={generateSuggestions}
            isLoading={isLoading}
            size="md"
            disabled={disabled}
          />
        </div>
      </div>
      {error && <span className="ai-input-error">{error}</span>}

      <AISuggestionsPopover
        isOpen={showSuggestions}
        suggestions={suggestions}
        isLoading={isLoading}
        onSelect={(s) => { onChange({ target: { value: s } }); setShowSuggestions(false); }}
        onGenerateMore={generateSuggestions}
        onCustomPrompt={() => { setShowSuggestions(false); setShowCustomPrompt(true); }}
        onClose={() => setShowSuggestions(false)}
      />

      {showCustomPrompt && (
        <AICustomPromptModal
          isOpen={showCustomPrompt}
          fieldType={fieldType}
          currentValue={value}
          onGenerate={(result) => { onChange({ target: { value: result } }); setShowCustomPrompt(false); }}
          onClose={() => setShowCustomPrompt(false)}
        />
      )}
    </div>
  );
};

// ============================================
// AI CUSTOM PROMPT MODAL
// ============================================

const AICustomPromptModal = ({ isOpen, fieldType, currentValue, onGenerate, onClose }) => {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const quickActions = [
    { label: 'More formal', prompt: 'Make it more formal and professional' },
    { label: 'More casual', prompt: 'Make it more casual and friendly' },
    { label: 'Shorter', prompt: 'Make it shorter and more concise' },
    { label: 'More detailed', prompt: 'Add more detail and explanation' },
    { label: 'Add examples', prompt: 'Include practical examples' },
  ];

  const fieldLabels = {
    training_title: 'Training Title',
    training_description: 'Training Description',
    module_title: 'Module Title',
    module_description: 'Module Description',
    sticky_title: 'Topic Title',
    task_title: 'Task Title',
    task_content: 'Task Content',
    question_prompt: 'Question',
  };

  const handleGenerate = async (customPrompt) => {
    setIsGenerating(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    onGenerate(`Generated: ${customPrompt || prompt}`);
    setIsGenerating(false);
    setPrompt('');
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>✨ Custom AI Prompt</h3>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <div className="modal-content">
          <div className="prompt-context">
            <div className="context-row">
              <span className="context-label">Field:</span>
              <span className="context-value">{fieldLabels[fieldType] || fieldType}</span>
            </div>
            {currentValue && (
              <div className="context-row">
                <span className="context-label">Current:</span>
                <span className="context-value">"{currentValue.slice(0, 50)}{currentValue.length > 50 ? '...' : ''}"</span>
              </div>
            )}
          </div>

          <div className="form-group">
            <label>Your instructions</label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe what you want..."
              rows={3}
            />
          </div>

          <div className="quick-actions">
            <label>Quick actions:</label>
            <div className="quick-action-chips">
              {quickActions.map((action, i) => (
                <button
                  key={i}
                  className="quick-action-chip"
                  onClick={() => handleGenerate(action.prompt)}
                  disabled={isGenerating}
                >
                  {action.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn-secondary" onClick={onClose}>Cancel</button>
          <button
            className="btn-primary"
            onClick={() => handleGenerate()}
            disabled={!prompt.trim() || isGenerating}
          >
            {isGenerating ? 'Generating...' : '✨ Generate'}
          </button>
        </div>
      </div>
    </div>
  );
};

// ============================================
// AI RICH TEXT TOOLBAR
// ============================================

const AIRichTextToolbar = ({ onAction, disabled = false }) => {
  const [showMenu, setShowMenu] = useState(false);

  const actions = [
    { id: 'generate', icon: '📝', label: 'Generate Content' },
    { id: 'expand', icon: '➕', label: 'Expand Selection' },
    { id: 'rewrite', icon: '✏️', label: 'Rewrite & Improve' },
    { id: 'summarize', icon: '📋', label: 'Summarize' },
    { id: 'questions', icon: '❓', label: 'Generate Questions' },
  ];

  return (
    <div className="ai-rich-toolbar">
      <div className="toolbar-group">
        <button className="toolbar-btn"><strong>B</strong></button>
        <button className="toolbar-btn"><em>I</em></button>
        <button className="toolbar-btn">H</button>
        <button className="toolbar-btn">•</button>
        <button className="toolbar-btn">🔗</button>
      </div>

      <div className="toolbar-divider" />

      <div className="ai-toolbar-group">
        <button
          className={`toolbar-btn ai-btn ${showMenu ? 'active' : ''}`}
          onClick={() => setShowMenu(!showMenu)}
          disabled={disabled}
        >
          ✨ AI Assist ▼
        </button>

        {showMenu && (
          <div className="ai-menu">
            {actions.map((action) => (
              <button
                key={action.id}
                className="ai-menu-item"
                onClick={() => { onAction(action.id); setShowMenu(false); }}
              >
                <span>{action.icon}</span>
                <span>{action.label}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// ============================================
// AI QUESTION GENERATOR
// ============================================

const AIQuestionGenerator = ({ isOpen, context = {}, onGenerate, onClose }) => {
  const [types, setTypes] = useState({ multiple_choice: true, true_false: true, fill_in: false, matching: false });
  const [count, setCount] = useState(5);
  const [difficulty, setDifficulty] = useState('medium');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    setIsGenerating(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const questions = [
      { type: 'multiple_choice', prompt: 'Sample question 1?', options: ['A', 'B', 'C', 'D'], correctAnswer: 'A', points: 10 },
      { type: 'true_false', prompt: 'Sample statement.', correctAnswer: true, points: 5 },
    ];
    onGenerate(questions);
    setIsGenerating(false);
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>✨ Generate Questions</h3>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <div className="modal-content">
          <div className="context-info">
            Based on: <strong>{context.stickyTitle || context.moduleTitle || 'Content'}</strong>
          </div>

          <div className="form-group">
            <label>Question Types</label>
            <div className="type-grid">
              {Object.entries(types).map(([type, checked]) => (
                <label key={type} className="checkbox-item">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => setTypes(prev => ({ ...prev, [type]: !prev[type] }))}
                  />
                  <span>{type.replace('_', ' ')}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Count</label>
              <select value={count} onChange={(e) => setCount(Number(e.target.value))}>
                <option value={3}>3</option>
                <option value={5}>5</option>
                <option value={10}>10</option>
              </select>
            </div>
            <div className="form-group">
              <label>Difficulty</label>
              <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn-primary" onClick={handleGenerate} disabled={isGenerating}>
            {isGenerating ? 'Generating...' : '✨ Generate'}
          </button>
        </div>
      </div>
    </div>
  );
};

// ============================================
// STYLES
// ============================================

const aiInputStyles = `
  /* AI Sparkle Button */
  .ai-sparkle-btn {
    background: none;
    border: none;
    cursor: pointer;
    color: #94a3b8;
    padding: 6px;
    border-radius: 8px;
    transition: all 0.2s;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .ai-sparkle-btn:hover:not(:disabled) {
    color: #f97316;
    background: rgba(249, 115, 22, 0.1);
  }
  .ai-sparkle-btn:disabled { opacity: 0.5; cursor: not-allowed; }
  .ai-sparkle-btn.loading svg,
  .ai-sparkle-btn .spinning { animation: spin 1s linear infinite; }
  @keyframes spin { to { transform: rotate(360deg); } }

  /* AI Input */
  .ai-input-container { position: relative; margin-bottom: 16px; }
  .ai-input-label { display: block; font-size: 14px; font-weight: 600; margin-bottom: 8px; color: #374151; }
  .ai-input-wrapper {
    display: flex;
    align-items: center;
    background: white;
    border: 2px solid #e2e8f0;
    border-radius: 12px;
    transition: border-color 0.2s;
  }
  .ai-input-wrapper:focus-within { border-color: #2563eb; }
  .ai-input-wrapper.has-error { border-color: #ef4444; }
  .ai-input-field {
    flex: 1;
    padding: 12px 14px;
    border: none;
    outline: none;
    font-size: 15px;
    background: transparent;
    border-radius: 12px;
  }
  .ai-input-wrapper .ai-sparkle-btn { margin-right: 8px; }
  .ai-input-error { display: block; color: #ef4444; font-size: 12px; margin-top: 4px; }

  /* AI Textarea */
  .ai-textarea-container { position: relative; margin-bottom: 16px; }
  .ai-textarea-wrapper {
    background: white;
    border: 2px solid #e2e8f0;
    border-radius: 12px;
    transition: border-color 0.2s;
  }
  .ai-textarea-wrapper:focus-within { border-color: #2563eb; }
  .ai-textarea-field {
    width: 100%;
    padding: 12px 14px;
    border: none;
    outline: none;
    font-size: 15px;
    resize: none;
    font-family: inherit;
    border-radius: 12px 12px 0 0;
  }
  .ai-textarea-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 8px 12px;
    border-top: 1px solid #f1f5f9;
  }
  .char-count { font-size: 12px; color: #94a3b8; }

  /* Suggestions Popover */
  .ai-suggestions-popover {
    position: absolute;
    z-index: 100;
    width: 300px;
    background: white;
    border-radius: 12px;
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
    border: 1px solid #e2e8f0;
    overflow: hidden;
    margin-top: 4px;
    animation: fadeIn 0.2s ease;
  }
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(-8px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .popover-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 16px;
    border-bottom: 1px solid #e2e8f0;
    background: #f8fafc;
  }
  .popover-title { font-size: 14px; font-weight: 600; color: #374151; }
  .popover-close {
    background: none;
    border: none;
    color: #94a3b8;
    cursor: pointer;
    font-size: 16px;
    padding: 4px;
  }
  .popover-content { padding: 8px; max-height: 200px; overflow-y: auto; }
  .suggestions-loading { padding: 12px; }
  .skeleton-line {
    height: 16px;
    background: linear-gradient(90deg, #e5e7eb 25%, #f3f4f6 50%, #e5e7eb 75%);
    background-size: 200% 100%;
    animation: shimmer 1.5s infinite;
    border-radius: 4px;
    margin-bottom: 8px;
  }
  @keyframes shimmer { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }
  .suggestions-list { display: flex; flex-direction: column; }
  .suggestion-item {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    padding: 12px;
    background: none;
    border: none;
    text-align: left;
    cursor: pointer;
    border-radius: 8px;
    transition: background 0.15s;
    width: 100%;
  }
  .suggestion-item:hover { background: #f1f5f9; }
  .suggestion-bullet { color: #94a3b8; font-size: 12px; margin-top: 2px; }
  .suggestion-text { font-size: 14px; color: #374151; line-height: 1.4; }
  .no-suggestions { text-align: center; padding: 20px; color: #64748b; }
  .no-suggestions button {
    background: #2563eb;
    color: white;
    border: none;
    padding: 8px 16px;
    border-radius: 8px;
    cursor: pointer;
    margin-top: 12px;
  }
  .popover-footer {
    display: flex;
    gap: 8px;
    padding: 12px;
    border-top: 1px solid #e2e8f0;
    background: #f8fafc;
  }
  .footer-btn {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    padding: 10px;
    background: white;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    font-size: 13px;
    font-weight: 500;
    color: #475569;
    cursor: pointer;
  }
  .footer-btn:hover { background: #f1f5f9; }
  .footer-btn:disabled { opacity: 0.5; cursor: not-allowed; }

  /* Modal */
  .modal-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
    z-index: 200;
  }
  .modal {
    background: white;
    border-radius: 16px;
    width: 100%;
    max-width: 440px;
    max-height: 90vh;
    overflow: hidden;
  }
  .modal-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px 20px;
    border-bottom: 1px solid #e2e8f0;
  }
  .modal-header h3 { font-size: 18px; font-weight: 600; }
  .modal-close { background: none; border: none; color: #94a3b8; cursor: pointer; font-size: 18px; }
  .modal-content { padding: 20px; overflow-y: auto; }
  .modal-footer {
    display: flex;
    gap: 12px;
    padding: 16px 20px;
    border-top: 1px solid #e2e8f0;
  }
  .modal-footer button { flex: 1; padding: 12px; border-radius: 10px; font-size: 15px; font-weight: 600; cursor: pointer; }
  .btn-secondary { background: white; border: 1px solid #e2e8f0; color: #64748b; }
  .btn-primary { background: linear-gradient(135deg, #f97316, #ea580c); border: none; color: white; }
  .btn-primary:disabled { background: #94a3b8; cursor: not-allowed; }

  /* Custom Prompt Modal */
  .prompt-context {
    background: #f8fafc;
    border-radius: 10px;
    padding: 14px;
    margin-bottom: 20px;
  }
  .context-row { display: flex; gap: 8px; margin-bottom: 6px; }
  .context-row:last-child { margin-bottom: 0; }
  .context-label { font-size: 13px; color: #64748b; }
  .context-value { font-size: 13px; font-weight: 500; color: #374151; }
  .form-group { margin-bottom: 16px; }
  .form-group label { display: block; font-size: 14px; font-weight: 600; margin-bottom: 8px; }
  .form-group textarea, .form-group select {
    width: 100%;
    padding: 12px;
    border: 2px solid #e2e8f0;
    border-radius: 10px;
    font-size: 14px;
    font-family: inherit;
  }
  .form-group textarea:focus, .form-group select:focus { outline: none; border-color: #2563eb; }
  .quick-actions { margin-top: 20px; }
  .quick-actions > label { font-size: 13px; color: #64748b; margin-bottom: 10px; display: block; }
  .quick-action-chips { display: flex; flex-wrap: wrap; gap: 8px; }
  .quick-action-chip {
    padding: 8px 14px;
    background: white;
    border: 1px solid #e2e8f0;
    border-radius: 20px;
    font-size: 13px;
    color: #475569;
    cursor: pointer;
  }
  .quick-action-chip:hover:not(:disabled) { background: #f1f5f9; }
  .quick-action-chip:disabled { opacity: 0.5; cursor: not-allowed; }

  /* Rich Text Toolbar */
  .ai-rich-toolbar {
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 8px 12px;
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    border-radius: 12px 12px 0 0;
  }
  .toolbar-group { display: flex; gap: 2px; }
  .toolbar-btn {
    width: 32px;
    height: 32px;
    background: none;
    border: none;
    border-radius: 6px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    color: #475569;
    font-size: 14px;
  }
  .toolbar-btn:hover { background: #e2e8f0; }
  .toolbar-divider { width: 1px; height: 24px; background: #e2e8f0; margin: 0 8px; }
  .ai-toolbar-group { position: relative; margin-left: auto; }
  .toolbar-btn.ai-btn { width: auto; padding: 6px 12px; color: #f97316; font-weight: 500; }
  .toolbar-btn.ai-btn.active, .toolbar-btn.ai-btn:hover { background: rgba(249, 115, 22, 0.1); }
  .ai-menu {
    position: absolute;
    top: 100%;
    right: 0;
    margin-top: 4px;
    width: 200px;
    background: white;
    border-radius: 10px;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
    border: 1px solid #e2e8f0;
    overflow: hidden;
    z-index: 100;
  }
  .ai-menu-item {
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    padding: 12px 14px;
    background: none;
    border: none;
    border-bottom: 1px solid #f1f5f9;
    cursor: pointer;
    font-size: 14px;
    color: #374151;
    text-align: left;
  }
  .ai-menu-item:last-child { border-bottom: none; }
  .ai-menu-item:hover { background: #f8fafc; }

  /* Question Generator */
  .context-info {
    background: #eff6ff;
    border-radius: 10px;
    padding: 12px 16px;
    margin-bottom: 20px;
    font-size: 14px;
    color: #1e40af;
  }
  .type-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }
  .checkbox-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 12px;
    background: #f8fafc;
    border-radius: 10px;
    cursor: pointer;
  }
  .checkbox-item:hover { background: #f1f5f9; }
  .checkbox-item input { width: 18px; height: 18px; accent-color: #2563eb; }
  .checkbox-item span { font-size: 14px; color: #374151; text-transform: capitalize; }
  .form-row { display: flex; gap: 16px; }
  .form-row .form-group { flex: 1; }
`;

export {
  AISparkleButton,
  AISuggestionsPopover,
  AIInput,
  AITextarea,
  AICustomPromptModal,
  AIRichTextToolbar,
  AIQuestionGenerator,
  aiInputStyles,
};
