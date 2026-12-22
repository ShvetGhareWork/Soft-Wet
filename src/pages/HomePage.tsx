import { Link } from 'react-router-dom';
import { getAllTopics, getSections } from '../lib/notes';
import { ArrowForwardIcon, SearchIcon } from '../components/Icons';

interface HomePageProps {
  onOpenSearch: () => void;
}

export function HomePage({ onOpenSearch }: HomePageProps) {
  const sections = getSections();
  const totalTopics = getAllTopics().length;

  return (
    <div className="page-container">
      <main className="reading-col">
        <header className="jojo-hero">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--gutter-sm)' }}>
            <div className="jojo-hero-meta">
              <span className="stand-badge">STAND: HLD / LLD</span>
              <span className="menacing-tag" aria-hidden="true">ゴゴゴゴ</span>
            </div>
            <h1 className="h-lg jojo-display">Shvet&apos;s Bizarre Notes</h1>
            <p className="lead-text">
              &ldquo;Yare Yare Daze...&rdquo; — Concise software engineering revision notes for distributed systems, Java internals, caching, microservices, and design patterns.
            </p>
          </div>
          <div className="jojo-hero-img-wrap">
            <img
              src="/jojo/hero-pose.jpg"
              alt="Stylized JoJo-inspired software engineer striking a dramatic pose"
              className="jojo-hero-img"
            />
          </div>
        </header>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--gutter-md)' }}>
          <div className="home-search-wrap">
            <span className="home-search-icon">
              <SearchIcon size={20} />
            </span>
            <button
              type="button"
              className="home-search-input"
              onClick={onOpenSearch}
              aria-label="Search all revision notes"
            >
              <span style={{ color: 'var(--muted)' }}>
                Search topics, patterns, or keywords (e.g. Cache Stampede, Kafka)...
              </span>
            </button>
            <span className="kbd-hint">Ctrl+K</span>
          </div>

          <div className="home-quick-row">
            <Link to="/quick-revision" className="accent-link">
              <span>Stand Stats &amp; Quick revision</span>
              <ArrowForwardIcon size={16} />
            </Link>
            <span style={{ fontSize: '14px', lineHeight: '22px', color: 'var(--muted)' }}>
              — one-line abilities for all {totalTopics} topics
            </span>
          </div>
        </div>

        <Link to="/dsa" className="sbr-addon-banner">
          <div className="sbr-addon-banner-top">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span className="stand-badge">NEW ADDON • PART 7</span>
              <span className="menacing-tag" aria-hidden="true">ゴゴゴゴ</span>
            </div>
            <span className="accent-link" style={{ fontSize: '14px' }}>
              <span>Enter Steel Ball Run</span>
              <ArrowForwardIcon size={16} />
            </span>
          </div>
          <h2 className="h-md jojo-display" style={{ margin: 0 }}>
            Steel Ball Run: IITD DSA Notes
          </h2>
          <p style={{ margin: 0, fontSize: '14px', color: 'var(--muted)' }}>
            37 lectures by Dr. Naveen Garg (IIT Delhi / NPTEL) — from Stacks &amp; Hashing to AVL, Red-Black Trees, Graphs, MST, and Dynamic Programming.
          </p>
        </Link>

        <section aria-label="Note sections" className="sections-list">
          {sections.map((section, idx) => (
            <div key={section.slug} className="section-item">
              <div className="section-item-header">
                <h2 className="h-md">
                  Part {idx + 1}: {section.name}
                </h2>
                <span className="section-count">
                  {section.topics.length} {section.topics.length === 1 ? 'topic' : 'topics'}
                </span>
              </div>
              <p className="section-topics">
                {section.topics.map((topic) => (
                  <Link key={topic.path} to={topic.path}>
                    {topic.title}
                  </Link>
                ))}
              </p>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
