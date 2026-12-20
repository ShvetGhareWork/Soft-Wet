export interface Topic {
  slug: string;
  sectionSlug: string;
  path: string;
  title: string;
  summary: string;
  section: string;
  order: number;
  sketch: string;
  rawBody: string;
  keyPointsMd: string;
  detailsMd: string;
  interviewTrapMd: string | null;
}

export interface SectionGroup {
  name: string;
  slug: string;
  topics: Topic[];
}

const SECTION_ORDER = [
  'Distributed Systems',
  'Java and Spring',
  'Messaging and Caching',
  'Microservices',
  'Design Patterns',
];

const rawModules = import.meta.glob('/content/**/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

function parseFrontmatter(raw: string): {
  data: Record<string, string>;
  body: string;
} {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) {
    return { data: {}, body: raw };
  }

  const data: Record<string, string> = {};
  const lines = match[1].split(/\r?\n/);
  for (const line of lines) {
    const idx = line.indexOf(':');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const val = line.slice(idx + 1).trim();
    data[key] = val;
  }

  return { data, body: match[2].trim() };
}

function splitSections(body: string): {
  keyPointsMd: string;
  detailsMd: string;
  interviewTrapMd: string | null;
} {
  const h2Regex = /^##\s+(.+)$/gm;
  const matches: { heading: string; start: number; contentStart: number }[] = [];

  let m: RegExpExecArray | null;
  while ((m = h2Regex.exec(body)) !== null) {
    matches.push({
      heading: m[1].trim(),
      start: m.index,
      contentStart: m.index + m[0].length,
    });
  }

  let keyPointsMd = '';
  let detailsMd = '';
  let interviewTrapMd: string | null = null;

  for (let i = 0; i < matches.length; i++) {
    const current = matches[i];
    const nextStart = i + 1 < matches.length ? matches[i + 1].start : body.length;
    const content = body.slice(current.contentStart, nextStart).trim();
    const lower = current.heading.toLowerCase();

    if (lower === 'key points') {
      keyPointsMd = content;
    } else if (lower === 'details') {
      detailsMd = content;
    } else if (lower === 'interview trap') {
      interviewTrapMd = content;
    }
  }

  return { keyPointsMd, detailsMd, interviewTrapMd };
}

const allTopics: Topic[] = Object.entries(rawModules)
  .map(([filePath, raw]) => {
    const parts = filePath.split('/');
    const fileName = parts[parts.length - 1] ?? '';
    const sectionSlug = parts[parts.length - 2] ?? '';
    const slug = fileName.replace(/\.md$/, '');

    const { data, body } = parseFrontmatter(raw);
    const { keyPointsMd, detailsMd, interviewTrapMd } = splitSections(body);

    return {
      slug,
      sectionSlug,
      path: `/${sectionSlug}/${slug}`,
      title: data.title || slug,
      summary: data.summary || '',
      section: data.section || sectionSlug,
      order: Number(data.order) || 999,
      sketch: data.sketch || `/pages/${slug}.png`,
      rawBody: body,
      keyPointsMd,
      detailsMd,
      interviewTrapMd,
    };
  })
  .sort((a, b) => a.order - b.order);

const sectionGroups: SectionGroup[] = SECTION_ORDER.map((name) => {
  const topics = allTopics.filter((t) => t.section === name);
  return {
    name,
    slug: topics[0]?.sectionSlug || name.toLowerCase().replace(/\s+/g, '-'),
    topics,
  };
}).filter((g) => g.topics.length > 0);

export function getAllTopics(): Topic[] {
  return allTopics;
}

export function getSections(): SectionGroup[] {
  return sectionGroups;
}

export function getTopicByPath(sectionSlug: string, topicSlug: string): Topic | undefined {
  return allTopics.find(
    (t) => t.sectionSlug === sectionSlug && t.slug === topicSlug
  );
}

export function getAdjacentTopics(topic: Topic): {
  prev: Topic | null;
  next: Topic | null;
} {
  const idx = allTopics.findIndex((t) => t.path === topic.path);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? allTopics[idx - 1] : null,
    next: idx < allTopics.length - 1 ? allTopics[idx + 1] : null,
  };
}
