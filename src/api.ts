import fetch from 'node-fetch';

const TOP_STORIES_URL = 'https://hacker-news.firebaseio.com/v0/topstories.json';

export async function fetchTopStoryIds(count: number): Promise<number[]> {
  const response = await fetch(TOP_STORIES_URL);

  if (!response.ok) {
    throw new Error(`Failed to fetch top stories: HTTP ${response.status}`);
  }

  const ids: number[] = await response.json() as number[];
  return ids.slice(0, count);
}
