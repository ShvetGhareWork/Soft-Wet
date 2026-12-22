import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { getSections, type Track } from '../lib/notes';
import {
  ChevronRightIcon,
  CloseIcon,
  MenuIcon,
  MoonIcon,
  SearchIcon,
  SunIcon,
  TableRowsIcon,
} from './Icons';
import { SearchModal } from './SearchModal';

interface LayoutProps {
  children: React.ReactNode;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
}

export function Layout({ children, searchOpen, setSearchOpen }: LayoutProps) {
  const location = useLocation();
  const isDsa = location.pathname === '/dsa' || location.pathname.startsWith('/dsa/');
  const activeTrack: Track = isDsa ? 'dsa' : 'hld-lld';
  const sections = getSections(activeTrack);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [isDark, setIsDark] = useState(() =>
    document.documentElement.classList.contains('dark')
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-universe', isDsa ? 'sbr' : 'hld');
  }, [isDsa]);

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    function handleGlobalKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
        return;
      }
      if (e.key === '/' && !searchOpen) {
        const tag = (e.target as HTMLElement | null)?.tagName;
        const isEditable =
          tag === 'INPUT' ||
          tag === 'TEXTAREA' ||
          (e.target as HTMLElement | null)?.isContentEditable;
        if (!isEditable) {
          e.preventDefault();
          setSearchOpen(true);
        }
      }
    }
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, [searchOpen, setSearchOpen]);

  function toggleTheme() {
    const nextDark = !isDark;
    setIsDark(nextDark);
    if (nextDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }

  return (
    <div className="app-shell">
      {/* Desktop Left Sidebar */}
      <aside className="sidebar" aria-label="Primary navigation">
        <div className="sidebar-header">
          <div className="sidebar-brand-row">
            <Link to={isDsa ? '/dsa' : '/'} className="brand-link">
              {isDsa ? 'Steel Ball Run: DSA' : "Shvet's Bizarre Notes"}
            </Link>
            <button
              type="button"
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDark ? <SunIcon size={16} /> : <MoonIcon size={16} />}
            </button>
          </div>

          <div className="universe-switcher" role="navigation" aria-label="Note universe">
            <Link to="/" className={`universe-tab${!isDsa ? ' active' : ''}`}>
              HLD / LLD
            </Link>
            <Link to="/dsa" className={`universe-tab${isDsa ? ' active' : ''}`}>
              SBR: DSA
            </Link>
          </div>

          <button
            type="button"
            className="sidebar-search-btn"
            onClick={() => setSearchOpen(true)}
            aria-label="Search notes"
          >
            <span className="sidebar-search-icon">
              <SearchIcon size={16} />
            </span>
            <span>Search...</span>
            <span className="kbd-hint">Ctrl+K</span>
          </button>

          <NavLink
            to={isDsa ? '/dsa/quick-revision' : '/quick-revision'}
            className={({ isActive }) =>
              `quick-rev-link${isActive ? ' active' : ''}`
            }
          >
            <TableRowsIcon size={16} />
            <span>Quick revision</span>
          </NavLink>
        </div>

        <nav className="sidebar-nav" aria-label="Topics">
          {sections.map((section) => {
            const hasActiveTopic = section.topics.some(
              (t) => t.path === location.pathname
            );
            return (
              <details
                key={section.slug}
                className="nav-section"
                open={hasActiveTopic || location.pathname === '/' || location.pathname === '/dsa'}
              >
                <summary>
                  <span>{section.name}</span>
                  <span className="nav-section-chevron">
                    <ChevronRightIcon size={16} />
                  </span>
                </summary>
                <ul className="nav-topic-list">
                  {section.topics.map((topic) => (
                    <li key={topic.path}>
                      <NavLink
                        to={topic.path}
                        className={({ isActive }) =>
                          `nav-topic-link${isActive ? ' active' : ''}`
                        }
                      >
                        {topic.title}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </details>
            );
          })}
        </nav>
      </aside>

      {/* Main Wrapper */}
      <div className="main-wrapper">
        {/* Sticky Mobile Top Bar */}
        <header className="mobile-topbar">
          <button
            type="button"
            className="tap-target"
            aria-label="Open navigation menu"
            onClick={() => setDrawerOpen(true)}
          >
            <MenuIcon size={20} />
          </button>

          <Link to={isDsa ? '/dsa' : '/'} className="brand-link">
            {isDsa ? 'Steel Ball Run: DSA' : "Shvet's Bizarre Notes"}
          </Link>

          <div className="mobile-topbar-actions">
            <button
              type="button"
              className="tap-target"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDark ? <SunIcon size={18} /> : <MoonIcon size={18} />}
            </button>
            <button
              type="button"
              className="tap-target"
              aria-label="Search notes"
              onClick={() => setSearchOpen(true)}
            >
              <SearchIcon size={20} />
            </button>
          </div>
        </header>

        {children}
      </div>

      {/* Mobile Slide-Over Drawer */}
      {drawerOpen && (
        <div
          className="drawer-backdrop"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDrawerOpen(false);
          }}
        >
          <div
            className="drawer-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="mobile-drawer-title"
          >
            <header className="drawer-header">
              <h2 id="mobile-drawer-title" className="h-sm jojo-display">
                Shvet&apos;s Bizarre Notes
              </h2>
              <button
                type="button"
                className="tap-target"
                aria-label="Close navigation menu"
                onClick={() => setDrawerOpen(false)}
              >
                <CloseIcon size={20} />
              </button>
            </header>

            <nav className="drawer-nav" aria-label="Mobile topics">
              <div className="universe-switcher" style={{ marginBottom: '8px' }}>
                <Link to="/" className={`universe-tab${!isDsa ? ' active' : ''}`}>
                  HLD / LLD
                </Link>
                <Link to="/dsa" className={`universe-tab${isDsa ? ' active' : ''}`}>
                  SBR: DSA
                </Link>
              </div>
              <NavLink
                to={isDsa ? '/dsa/quick-revision' : '/quick-revision'}
                className={({ isActive }) =>
                  `drawer-topic-link${isActive ? ' active' : ''}`
                }
              >
                Quick revision
              </NavLink>
              {sections.map((section) => (
                <div key={section.slug} style={{ marginTop: '8px' }}>
                  <div
                    style={{
                      padding: '4px 8px',
                      fontSize: '12px',
                      fontWeight: 500,
                      color: 'var(--muted)',
                    }}
                  >
                    {section.name}
                  </div>
                  {section.topics.map((topic) => (
                    <NavLink
                      key={topic.path}
                      to={topic.path}
                      className={({ isActive }) =>
                        `drawer-topic-link${isActive ? ' active' : ''}`
                      }
                    >
                      {topic.title}
                    </NavLink>
                  ))}
                </div>
              ))}
            </nav>
          </div>
        </div>
      )}

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
