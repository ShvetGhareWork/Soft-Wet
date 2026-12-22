import { Link } from 'react-router-dom';
import { getAllTopics, getSections } from '../lib/notes';
import { ArrowForwardIcon, SearchIcon } from '../components/Icons';

interface DsaHomePageProps {
  onOpenSearch: () => void;
}

export function DsaHomePage({ onOpenSearch }: DsaHomePageProps) {
  const sections = getSections('dsa');
  const totalTopics = getAllTopics('dsa').length;

  return (
    <div className="page-container">
      <main className="reading-col">
        <header className="jojo-hero">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--gutter-sm)' }}>
            <div className="jojo-hero-meta">
              <span className="stand-badge">PART 7: STEEL BALL RUN</span>
              <span className="menacing-tag" aria-hidden="true">ゴゴゴゴ</span>
            </div>
            <h1 className="h-lg jojo-display">Steel Ball Run: DSA</h1>
            <p className="lead-text">
              &ldquo;Lesson 5: The shortest route was a detour.&rdquo; — Rigorous Data Structures &amp; Algorithms notes from <strong>Dr. Naveen Garg</strong> (IIT Delhi / NPTEL), mapped across 9 transcontinental race stages.
            </p>
            <div className="dsa-meta-row">
              <span className="dsa-pill dsa-pill-accent">STAND: TUSK ACT 4 / BALL BREAKER</span>
              <span className="dsa-pill">37 IITD Lectures</span>
              <span className="dsa-pill">{totalTopics} Revision Topics</span>
            </div>
          </div>
          <div className="jojo-hero-img-wrap">
            <img
              src="/jojo/sbr-hero.jpg"
              alt="Stylized JoJo Part 7 Steel Ball Run rider holding a glowing Steel Ball etched with binary tree and graph patterns"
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
              aria-label="Search all DSA and HLD/LLD notes"
            >
              <span style={{ color: 'var(--muted)' }}>
                Search algorithms, trees, proofs, or complexities (e.g. AVL, Dijkstra, KMP)...
              </span>
            </button>
            <span className="kbd-hint">Ctrl+K</span>
          </div>

          <div className="home-quick-row">
            <Link to="/dsa/quick-revision" className="accent-link">
              <span>Golden Spin Quick Revision</span>
              <ArrowForwardIcon size={16} />
            </Link>
            <span style={{ fontSize: '14px', lineHeight: '22px', color: 'var(--muted)' }}>
              — Stand stats &amp; complexities for all {totalTopics} DSA topics
            </span>
          </div>
        </div>

        <section aria-label="Steel Ball Run DSA stages" className="sections-list">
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

        <footer
          style={{
            borderTop: '1px solid var(--border-subtle)',
            paddingTop: 'var(--gutter-md)',
            fontSize: '13px',
            color: 'var(--muted)',
          }}
        >
          Academic credit: <strong>Dr. Naveen Garg</strong>, Department of Computer Science &amp; Engineering, IIT Delhi (NPTEL Course 106102064).
        </footer>
      </main>
    </div>
  );
}
