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
        <header style={{ display: 'flex', flexDirection: 'column', gap: 'var(--gutter-sm)' }}>
          <h1 className="h-lg">Shvet&apos;s HLD/LLD Notes</h1>
          <p className="lead-text">
            Concise software engineering revision notes for distributed systems, Java internals, caching, microservices, and design patterns.
          </p>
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
              <span>Quick revision</span>
              <ArrowForwardIcon size={16} />
            </Link>
            <span style={{ fontSize: '14px', lineHeight: '22px', color: 'var(--muted)' }}>
              — one-line summaries for all {totalTopics} topics
            </span>
          </div>
        </div>

        <section aria-label="Note sections" className="sections-list">
          {sections.map((section) => (
            <div key={section.slug} className="section-item">
              <div className="section-item-header">
                <h2 className="h-md">{section.name}</h2>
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
