import { useMemo, useState } from 'react';
import Prism from 'prismjs';
import 'prismjs/components/prism-c';
import 'prismjs/components/prism-cpp';
import 'prismjs/components/prism-java';
import 'prismjs/components/prism-bash';
import 'prismjs/components/prism-json';
import { CheckIcon, CopyIcon } from './Icons';

interface CodeBlockProps {
  language?: string;
  code: string;
}

const LANG_MAP: Record<string, string> = {
  java: 'Java',
  cpp: 'C++',
  c: 'C',
  bash: 'Bash',
  sh: 'Shell',
  json: 'JSON',
};

export function CodeBlock({ language = 'text', code }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const normalizedLang = language.toLowerCase();
  const displayLang = LANG_MAP[normalizedLang] ?? (language || 'Code');

  const highlighted = useMemo(() => {
    const grammar = Prism.languages[normalizedLang];
    if (!grammar) return null;
    return Prism.highlight(code, grammar, normalizedLang);
  }, [code, normalizedLang]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard API unavailable
    }
  }

  return (
    <div className="code-block">
      <div className="code-block-header">
        <span className="code-lang">{displayLang}</span>
        <button
          type="button"
          className="copy-btn"
          onClick={handleCopy}
          aria-label="Copy code"
        >
          {copied ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
          <span>{copied ? 'ORA! Copied!' : 'Copy'}</span>
        </button>
      </div>
      <pre>
        {highlighted ? (
          <code dangerouslySetInnerHTML={{ __html: highlighted }} />
        ) : (
          <code>{code}</code>
        )}
      </pre>
    </div>
  );
}
