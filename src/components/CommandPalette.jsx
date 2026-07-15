import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, FileText, Home, Info, ExternalLink, Copy, Check, Sun, Moon, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { projectsData, personalInfo } from '../data/portfolioData';

export default function CommandPalette({ isOpen, onClose }) {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  
  const [search, setSearch] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  
  const inputRef = useRef(null);
  const paletteRef = useRef(null);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setSearch('');
      setSelectedIndex(0);
      document.body.style.overflow = 'hidden'; // Lock scrolling
    } else {
      document.body.style.overflow = ''; // Restore scrolling
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const staticActions = [
    {
      id: 'go-home',
      label: 'Go to Home',
      icon: <Home className="w-4 h-4" />,
      category: 'Navigation',
      action: () => { navigate('/'); onClose(); }
    },
    {
      id: 'go-about',
      label: 'Read About & Philosophy',
      icon: <Info className="w-4 h-4" />,
      category: 'Navigation',
      action: () => { navigate('/about'); onClose(); }
    },
    {
      id: 'toggle-theme',
      label: `Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`,
      icon: theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />,
      category: 'Preferences',
      action: () => { toggleTheme(); onClose(); }
    },
    {
      id: 'copy-email',
      label: 'Copy Email Address',
      icon: copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />,
      category: 'Contact',
      action: () => {
        navigator.clipboard.writeText('kavy.amrutiya@gmail.com');
        setCopied(true);
        setTimeout(() => {
          setCopied(false);
          onClose();
        }, 1000);
      }
    },
    {
      id: 'download-resume',
      label: 'Download Resume PDF',
      icon: <FileText className="w-4 h-4" />,
      category: 'Document',
      action: () => {
        window.open(personalInfo.resumeUrl, '_blank');
        onClose();
      }
    }
  ];

  // Map projects as actions
  const projectActions = projectsData.map((project) => ({
    id: `project-${project.id}`,
    label: `Case Study: ${project.title}`,
    subtitle: project.subtitle,
    icon: <ExternalLink className="w-4 h-4" />,
    category: 'Case Studies',
    action: () => { navigate(`/project/${project.id}`); onClose(); }
  }));

  const allActions = [...staticActions, ...projectActions];

  // Filter actions based on search input
  const filteredActions = allActions.filter(action =>
    action.label.toLowerCase().includes(search.toLowerCase()) ||
    action.category.toLowerCase().includes(search.toLowerCase()) ||
    (action.subtitle && action.subtitle.toLowerCase().includes(search.toLowerCase()))
  );

  // Keyboard navigation inside palette
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex(prev => (prev + 1) % filteredActions.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(prev => (prev - 1 + filteredActions.length) % filteredActions.length);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredActions[selectedIndex]) {
          filteredActions[selectedIndex].action();
        }
      } else if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, selectedIndex, filteredActions, onClose]);

  // Click outside to close
  const handleBackdropClick = (e) => {
    if (paletteRef.current && !paletteRef.current.contains(e.target)) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] px-4 bg-paper-dark/40 dark:bg-black/60 backdrop-blur-sm transition-opacity animate-fade-in"
      onClick={handleBackdropClick}
    >
      <div
        ref={paletteRef}
        className="w-full max-w-lg overflow-hidden bg-paper-light dark:bg-paper-dark thin-border shadow-2xl rounded-lg"
      >
        {/* Search header */}
        <div className="flex items-center px-4 py-3 thin-border-b bg-paper-light dark:bg-paper-dark">
          <Search className="w-5 h-5 text-neutral-400 mr-3" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Type a command or search..."
            className="flex-1 bg-transparent text-sm text-ink-light dark:text-ink-dark placeholder-neutral-400 focus:outline-none"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setSelectedIndex(0);
            }}
          />
          <button
            onClick={onClose}
            className="p-1 rounded-md text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition"
            aria-label="Close Command Palette"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Action list */}
        <div className="max-h-[350px] overflow-y-auto p-2">
          {filteredActions.length === 0 ? (
            <div className="text-center py-8 text-sm text-neutral-400 font-mono">
              No results found for "{search}"
            </div>
          ) : (
            Object.entries(
              filteredActions.reduce((acc, curr) => {
                if (!acc[curr.category]) acc[curr.category] = [];
                acc[curr.category].push(curr);
                return acc;
              }, {})
            ).map(([category, items]) => (
              <div key={category} className="mb-2">
                <div className="px-3 py-1.5 text-[10px] font-mono tracking-widest text-neutral-400 uppercase">
                  {category}
                </div>
                {items.map((item) => {
                  const globalIndex = filteredActions.indexOf(item);
                  const isSelected = globalIndex === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      onClick={item.action}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-md text-left transition-colors duration-150
                        ${isSelected 
                          ? 'bg-accent-gold/15 dark:bg-accent-gold/10 text-accent-bronze dark:text-accent-gold' 
                          : 'text-ink-light dark:text-ink-dark hover:bg-neutral-50 dark:hover:bg-neutral-900/50'
                        }`}
                      onMouseEnter={() => setSelectedIndex(globalIndex)}
                    >
                      <div className="flex items-center gap-3">
                        <span className={isSelected ? 'text-accent-bronze dark:text-accent-gold' : 'text-neutral-400'}>
                          {item.icon}
                        </span>
                        <div>
                          <div className="text-sm font-medium">{item.label}</div>
                          {item.subtitle && (
                            <div className="text-xs text-neutral-400">{item.subtitle}</div>
                          )}
                        </div>
                      </div>
                      
                      {isSelected && (
                        <span className="text-[10px] font-mono opacity-80 border border-current px-1.5 py-0.5 rounded">
                          ENTER
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>
        
        {/* Footer shortcuts */}
        <div className="px-4 py-2 thin-border-t bg-neutral-50 dark:bg-neutral-900/40 text-[10px] font-mono text-neutral-400 flex items-center justify-between">
          <div className="flex gap-3">
            <span><kbd className="border border-neutral-300 dark:border-neutral-700 px-1 rounded">↑↓</kbd> Navigate</span>
            <span><kbd className="border border-neutral-300 dark:border-neutral-700 px-1 rounded">⏎</kbd> Select</span>
            <span><kbd className="border border-neutral-300 dark:border-neutral-700 px-1 rounded">ESC</kbd> Close</span>
          </div>
          <div>
            <span>⌘K or Ctrl+K to toggle</span>
          </div>
        </div>
      </div>
    </div>
  );
}
