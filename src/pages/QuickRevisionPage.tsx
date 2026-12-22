import { Fragment, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { getSections, type Track } from '../lib/notes';
import { FilterIcon } from '../components/Icons';

interface QuickRevisionPageProps {
  track?: Track;
}

export function QuickRevisionPage({ track = 'hld-lld' }: QuickRevisionPageProps) {
  const [filter, setFilter] = useState('');
  const sections = getSections(track);
  const isDsa = track === 'dsa';

  const filteredSections = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return sections;

    return sections
      .map((sec) => ({
        ...sec,
        topics: sec.topics.filter(
          (t) =>
            t.title.toLowerCase().includes(q) ||
            t.summary.toLowerCase().includes(q) ||
            sec.name.toLowerCase().includes(q)
        ),
      }))
      .filter((sec) => sec.topics.length > 0);
  }, [filter, sections]);

  return (
    <div className="page-container">
      <main className="reading-col" style={{ gap: 'var(--gutter-lg)' }}>
        <header style={{ display: 'flex', flexDirection: 'column', gap: 'var(--gutter-sm)' }}>
          <div className="jojo-hero-meta">
            <span className="stand-badge">{isDsa ? 'GOLDEN SPIN STATS' : 'STAND STATS'}</span>
            <span className="menacing-tag" aria-hidden="true">ゴゴゴゴ</span>
          </div>
          <h1 className="h-lg jojo-display">
            {isDsa ? 'Steel Ball Run: Quick Revision' : 'Quick revision'}
          </h1>
          <p className="lead-text">
            {isDsa
              ? '“Nyoho!” — One-line summaries & complexities across all 9 IITD DSA race stages.'
              : '“Yare Yare Daze...” — One-line revision summaries grouped by section.'}
          </p>
        </header>

        <label className="filter-wrap">
          <span className="sr-only">Filter topics</span>
          <span className="filter-icon">
            <FilterIcon size={18} />
          </span>
          <input
            type="text"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Filter by topic or keyword..."
            className="filter-input"
          />
        </label>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th scope="col" className="qr-topic-cell">
                  Topic
                </th>
                <th scope="col">One-line summary</th>
              </tr>
            </thead>
            <tbody>
              {filteredSections.length === 0 ? (
                <tr>
                  <td colSpan={2} style={{ color: 'var(--muted)', textAlign: 'center', padding: '24px' }}>
                    No topics match &ldquo;{filter}&rdquo;.
                  </td>
                </tr>
              ) : (
                filteredSections.map((section) => (
                  <Fragment key={section.slug}>
                    <tr className="qr-group-row">
                      <th colSpan={2} scope="colgroup">
                        {section.name}
                      </th>
                    </tr>
                    {section.topics.map((topic) => (
                      <tr key={topic.path} className="qr-row">
                        <td className="qr-topic-cell">
                          <Link to={topic.path} className="qr-topic-link">
                            {topic.title}
                          </Link>
                        </td>
                        <td>{topic.summary}</td>
                      </tr>
                    ))}
                  </Fragment>
                ))
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
