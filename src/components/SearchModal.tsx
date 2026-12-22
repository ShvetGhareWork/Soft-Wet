import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { searchTopics } from '../lib/search';
import { CloseIcon, ReturnIcon, SearchIcon } from './Icons';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

export function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const groups = useMemo(() => searchTopics(query), [query]);
  const flatItems = useMemo(
    () => groups.flatMap((g) => g.items),
    [groups]
  );

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  if (!open) return null;

  function openTopic(path: string) {
    onClose();
    navigate(path);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (flatItems.length > 0) {
        setSelectedIndex((prev) => (prev + 1) % flatItems.length);
      }
      return;
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (flatItems.length > 0) {
        setSelectedIndex((prev) => (prev - 1 + flatItems.length) % flatItems.length);
      }
      return;
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      const target = flatItems[selectedIndex];
      if (target) {
        openTopic(target.path);
      }
    }
  }

  let runningIndex = -1;

  return (
    <div
      className="search-scrim"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onKeyDown={handleKeyDown}
    >
      <div
        className="search-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="search-modal-title"
      >
        <header className="search-dialog-header">
          <h2 id="search-modal-title" className="sr-only">
            Search notes
          </h2>
          <span className="sidebar-search-icon" style={{ position: 'static' }}>
            <SearchIcon size={20} />
          </span>
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Stands, patterns, or keywords (Yare Yare Daze)..."
            aria-label="Search notes"
            className="search-dialog-input"
          />
          <button
            type="button"
            className="tap-target"
            onClick={onClose}
            aria-label="Close search"
          >
            <CloseIcon size={18} />
          </button>
        </header>

        <div className="search-results">
          {groups.length === 0 ? (
            <div style={{ padding: '24px 16px', textAlign: 'center', color: 'var(--muted)', fontSize: '14px' }}>
              NANI?! No matching topics found.
            </div>
          ) : (
            groups.map((group) => (
              <div key={`${group.track}-${group.section}`}>
                <div className="search-group-title" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                  <span>{group.section}</span>
                  <span className="search-track-badge">
                    {group.track === 'dsa' ? 'SBR: DSA' : 'HLD/LLD'}
                  </span>
                </div>
                <ul className="search-result-list">
                  {group.items.map((item) => {
                    runningIndex += 1;
                    const idx = runningIndex;
                    const isSelected = idx === selectedIndex;
                    return (
                      <li key={item.path}>
                        <a
                          href={item.path}
                          className={`search-result-item${isSelected ? ' selected' : ''}`}
                          onMouseEnter={() => setSelectedIndex(idx)}
                          onClick={(e) => {
                            e.preventDefault();
                            openTopic(item.path);
                          }}
                        >
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', minWidth: 0 }}>
                            <span className="search-result-title">{item.title}</span>
                            <span className="search-result-summary">{item.summary}</span>
                          </div>
                          {isSelected && (
                            <span style={{ color: 'var(--link)', flexShrink: 0, display: 'flex' }}>
                              <ReturnIcon size={16} />
                            </span>
                          )}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))
          )}
        </div>

        <footer className="search-dialog-footer">
          <div className="search-hints-left">
            <span className="search-hint-group">
              <kbd className="kbd-hint">↑</kbd>
              <kbd className="kbd-hint">↓</kbd>
              <span>to move</span>
            </span>
            <span className="search-hint-group">
              <kbd className="kbd-hint">Enter</kbd>
              <span>to open</span>
            </span>
          </div>
          <span className="search-hint-group">
            <kbd className="kbd-hint">Esc</kbd>
            <span>to close</span>
          </span>
        </footer>
      </div>
    </div>
  );
}
