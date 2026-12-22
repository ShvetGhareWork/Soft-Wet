import FlexSearch from 'flexsearch';
import { getAllTopics, type Topic, type Track } from './notes';

const topics = getAllTopics();

const index = new FlexSearch.Index({
  tokenize: 'forward',
  resolution: 9,
});

topics.forEach((topic, i) => {
  const searchable = [
    topic.title,
    topic.summary,
    topic.section,
    topic.lecture ?? '',
    topic.complexity ?? '',
    topic.rawBody,
  ].join(' ');
  index.add(i, searchable);
});

export interface SearchGroup {
  section: string;
  track: Track;
  items: Topic[];
}

export function searchTopics(query: string): SearchGroup[] {
  const trimmed = query.trim();
  const matched: Topic[] = trimmed
    ? (index.search(trimmed, { limit: 25 }) as number[]).map((id) => topics[id])
    : topics.slice(0, 8);

  const groupsMap = new Map<string, { track: Track; items: Topic[] }>();
  for (const topic of matched) {
    if (!topic) continue;
    const key = `${topic.track}::${topic.section}`;
    const entry = groupsMap.get(key) ?? { track: topic.track, items: [] };
    entry.items.push(topic);
    groupsMap.set(key, entry);
  }

  return Array.from(groupsMap.entries()).map(([key, val]) => ({
    section: key.split('::').slice(1).join('::'),
    track: val.track,
    items: val.items,
  }));
}
