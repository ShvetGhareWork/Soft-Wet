import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ReactMarkdown, { type Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { getAdjacentTopics, getTopicByPath, type Track } from '../lib/notes';
import { CodeBlock } from '../components/CodeBlock';
import { ExpandMoreIcon } from '../components/Icons';

const markdownComponents: Components = {
  pre({ children }) {
    return <>{children}</>;
  },
  code({ className, children, ...props }) {
    const match = /language-(\w+)/.exec(className || '');
    const text = String(children).replace(/\n$/, '');
    const isBlock = Boolean(match) || text.includes('\n');
    if (isBlock) {
      return <CodeBlock language={match?.[1] ?? 'text'} code={text} />;
    }
    return (
      <code className={className} {...props}>
        {children}
      </code>
    );
  },
  table({ children }) {
    return (
      <div className="table-wrap">
        <table>{children}</table>
      </div>
    );
  },
};

interface TopicPageProps {
  track?: Track;
}

export function TopicPage({ track = 'hld-lld' }: TopicPageProps) {
  const { sectionSlug = '', topicSlug = '' } = useParams();
  const topic = getTopicByPath(sectionSlug, topicSlug, track);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
    window.scrollTo(0, 0);
  }, [sectionSlug, topicSlug]);

  if (!topic) {
    return (
      <div className="page-container">
        <main className="reading-col">
          <h1 className="h-lg">Topic not found</h1>
          <p className="lead-text">
            No note matched <code>{sectionSlug}/{topicSlug}</code>.
          </p>
          <div>
            <Link to="/" className="accent-link">
              Back to Home
            </Link>
          </div>
        </main>
      </div>
    );
  }

  const { prev, next } = getAdjacentTopics(topic);

  return (
    <div className="page-container">
      <main className="reading-col">
        <header className="topic-header">
          <nav aria-label="Breadcrumb" className="breadcrumb">
            <Link to={track === 'dsa' ? '/dsa' : '/'}>{topic.section}</Link>
            <span aria-hidden="true">/</span>
            <span className="breadcrumb-current">{topic.title}</span>
          </nav>
          <h1 className="h-lg jojo-display">{topic.title}</h1>
          <p className="lead-text">{topic.summary}</p>
          {(topic.lecture || topic.complexity) && (
            <div className="dsa-meta-row">
              {topic.lecture && (
                <span className="dsa-pill dsa-pill-accent">{topic.lecture}</span>
              )}
              {topic.complexity && (
                <span className="dsa-pill">{topic.complexity}</span>
              )}
            </div>
          )}
        </header>

        {topic.keyPointsMd && (
          <section id="key-points" className="markdown-body">
            <h2>Key points</h2>
            <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
              {topic.keyPointsMd}
            </ReactMarkdown>
          </section>
        )}

        {topic.detailsMd && (
          <section id="details" className="markdown-body">
            <h2>Details</h2>
            <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
              {topic.detailsMd}
            </ReactMarkdown>
          </section>
        )}

        {topic.interviewTrapMd && (
          <section id="interview-trap" className="callout-trap">
            <div className="callout-trap-header">
              <h3>{track === 'dsa' ? 'Lesson 5: Golden Spin Trap' : 'Menacing Interview Trap'}</h3>
              <span className="menacing-tag" aria-hidden="true">ゴゴゴゴ</span>
            </div>
            <div className="markdown-body">
              <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
                {topic.interviewTrapMd}
              </ReactMarkdown>
            </div>
          </section>
        )}

        {topic.sketch && (
          <section id="original-sketch">
            <details className="sketch-details">
              <summary className="sketch-summary">
                <span>Original sketch (Hermit Purple Vision)</span>
                <ExpandMoreIcon size={18} />
              </summary>
              <div className="sketch-body">
                <div className="sketch-frame">
                  {!imgError ? (
                    <img
                      src={topic.sketch}
                      alt={`Handwritten notebook page for ${topic.title}`}
                      className="sketch-img"
                      loading="lazy"
                      onError={() => setImgError(true)}
                    />
                  ) : (
                    <div className="sketch-missing">
                      Sketch image not found at <code>{topic.sketch}</code>. Add the scanned page to <code>public{topic.sketch}</code>.
                    </div>
                  )}
                </div>
              </div>
            </details>
          </section>
        )}

        <nav aria-label="Pagination" className="pagination">
          {prev ? (
            <Link to={prev.path} className="pagination-card">
              <span className="pagination-label">← Previous</span>
              <span className="pagination-title">{prev.title}</span>
            </Link>
          ) : (
            <div />
          )}
          {next && (
            <Link to={next.path} className="pagination-card next">
              <span className="pagination-label">To Be Continued →</span>
              <span className="pagination-title">{next.title}</span>
            </Link>
          )}
        </nav>
      </main>

      <aside aria-label="On this page" className="outline-aside">
        <div className="outline-sticky">
          <h2 className="outline-title">On this page</h2>
          <ul className="outline-list">
            {topic.keyPointsMd && (
              <li>
                <a href="#key-points">Key points</a>
              </li>
            )}
            {topic.detailsMd && (
              <li>
                <a href="#details">Details</a>
              </li>
            )}
            {topic.interviewTrapMd && (
              <li>
                <a href="#interview-trap">Interview trap</a>
              </li>
            )}
            {topic.sketch && (
              <li>
                <a href="#original-sketch">Original sketch</a>
              </li>
            )}
          </ul>
        </div>
      </aside>
    </div>
  );
}
