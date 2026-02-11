import fetch from 'node-fetch';

export interface Story {
  title: string;
  url: string;
}

const TOP_STORIES_URL = 'https://hacker-news.firebaseio.com/v0/topstories.json';
const ITEM_URL = (id: number) => `https://hacker-news.firebaseio.com/v0/item/${id}.json`;
const HN_ITEM_URL = (id: number) => `https://news.ycombinator.com/item?id=${id}`;

export async function fetchTopStoryIds(count: number): Promise<number[]> {
  const response = await fetch(TOP_STORIES_URL);

  if (!response.ok) {
    throw new Error(`Failed to fetch top stories: HTTP ${response.status}`);
  }

  const ids: number[] = await response.json() as number[];
  return ids.slice(0, count);
}

export async function fetchStoryDetail(id: number): Promise<Story> {
  const response = await fetch(ITEM_URL(id));

  if (!response.ok) {
    throw new Error(`Failed to fetch story ${id}: HTTP ${response.status}`);
  }

  const data = await response.json() as { title: string; url?: string };
  return {
    title: data.title,
    url: data.url ?? HN_ITEM_URL(id),
  };
}
