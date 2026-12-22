export type Track = 'hld-lld' | 'dsa';

export interface Topic {
  track: Track;
  slug: string;
  sectionSlug: string;
  path: string;
  title: string;
  summary: string;
  section: string;
  order: number;
  sketch: string | null;
  lecture?: string;
  complexity?: string;
  rawBody: string;
  keyPointsMd: string;
  detailsMd: string;
  interviewTrapMd: string | null;
}

export interface SectionGroup {
  name: string;
  slug: string;
  track: Track;
  topics: Topic[];
}

const HLD_SECTION_ORDER = [
  'Distributed Systems',
  'Java and Spring',
  'Messaging and Caching',
  'Microservices',
  'Design Patterns',
];

const DSA_SECTION_ORDER = [
  'Stage 1: San Diego Beach — Foundations & Linear Structures',
  'Stage 2: Arizona Desert — Dictionaries & Hashing',
  'Stage 3: Rocky Mountains — Trees & Traversals',
  "Stage 4: Devil's Palm — Balanced Search Trees & Tries",
  'Stage 5: Mississippi River — Priority Queues & Heaps',
  'Stage 6: Kansas & Chicago — Sorting, Selection & D&C',
  'Stage 7: Mackinac Island — Graph Theory & Traversals',
  'Stage 8: Philadelphia — Shortest Paths & MST',
  'Stage 9: Manhattan Finish — Dynamic Programming',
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
    let val = line.slice(idx + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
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
    const isDsa = filePath.startsWith('/content/dsa/');
    const track: Track = isDsa ? 'dsa' : 'hld-lld';
    const parts = filePath.split('/');
    const fileName = parts[parts.length - 1] ?? '';
    const sectionSlug = parts[parts.length - 2] ?? '';
    const slug = fileName.replace(/\.md$/, '');

    const { data, body } = parseFrontmatter(raw);
    const { keyPointsMd, detailsMd, interviewTrapMd } = splitSections(body);

    const path = isDsa
      ? `/dsa/${sectionSlug}/${slug}`
      : `/${sectionSlug}/${slug}`;

    const sketch = isDsa
      ? data.sketch || null
      : data.sketch || `/pages/${slug}.png`;

    return {
      track,
      slug,
      sectionSlug,
      path,
      title: data.title || slug,
      summary: data.summary || '',
      section: data.section || sectionSlug,
      order: Number(data.order) || 999,
      sketch,
      lecture: data.lecture || undefined,
      complexity: data.complexity || undefined,
      rawBody: body,
      keyPointsMd,
      detailsMd,
      interviewTrapMd,
    };
  })
  .sort((a, b) => a.order - b.order);

function buildSections(track: Track, orderList: string[]): SectionGroup[] {
  const trackTopics = allTopics.filter((t) => t.track === track);
  const ordered = orderList
    .map((name) => {
      const topics = trackTopics.filter((t) => t.section === name);
      return {
        name,
        slug: topics[0]?.sectionSlug || name.toLowerCase().replace(/\s+/g, '-'),
        track,
        topics,
      };
    })
    .filter((g) => g.topics.length > 0);

  // Include any sections not explicitly in orderList at the end
  const seenNames = new Set(ordered.map((g) => g.name));
  const extraMap = new Map<string, Topic[]>();
  for (const t of trackTopics) {
    if (!seenNames.has(t.section)) {
      const list = extraMap.get(t.section) ?? [];
      list.push(t);
      extraMap.set(t.section, list);
    }
  }
  for (const [name, topics] of extraMap.entries()) {
    ordered.push({
      name,
      slug: topics[0]?.sectionSlug || name.toLowerCase().replace(/\s+/g, '-'),
      track,
      topics,
    });
  }

  return ordered;
}

const sectionsByTrack: Record<Track, SectionGroup[]> = {
  'hld-lld': buildSections('hld-lld', HLD_SECTION_ORDER),
  dsa: buildSections('dsa', DSA_SECTION_ORDER),
};

export function getAllTopics(track?: Track): Topic[] {
  if (!track) return allTopics;
  return allTopics.filter((t) => t.track === track);
}

export function getSections(track: Track = 'hld-lld'): SectionGroup[] {
  return sectionsByTrack[track];
}

export function getTopicByPath(
  sectionSlug: string,
  topicSlug: string,
  track: Track = 'hld-lld'
): Topic | undefined {
  return allTopics.find(
    (t) => t.track === track && t.sectionSlug === sectionSlug && t.slug === topicSlug
  );
}

export function getAdjacentTopics(topic: Topic): {
  prev: Topic | null;
  next: Topic | null;
} {
  const trackTopics = allTopics.filter((t) => t.track === topic.track);
  const idx = trackTopics.findIndex((t) => t.path === topic.path);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? trackTopics[idx - 1] : null,
    next: idx < trackTopics.length - 1 ? trackTopics[idx + 1] : null,
  };
}
