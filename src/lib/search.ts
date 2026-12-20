import FlexSearch from 'flexsearch';
import { getAllTopics, type Topic } from './notes';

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
    topic.rawBody,
  ].join(' ');
  index.add(i, searchable);
});

export interface SearchGroup {
  section: string;
  items: Topic[];
}

export function searchTopics(query: string): SearchGroup[] {
  const trimmed = query.trim();
  const matched: Topic[] = trimmed
    ? (index.search(trimmed, { limit: 25 }) as number[]).map((id) => topics[id])
    : topics.slice(0, 8);

  const groupsMap = new Map<string, Topic[]>();
  for (const topic of matched) {
    if (!topic) continue;
    const list = groupsMap.get(topic.section) ?? [];
    list.push(topic);
    groupsMap.set(topic.section, list);
  }

  return Array.from(groupsMap.entries()).map(([section, items]) => ({
    section,
    items,
  }));
}
