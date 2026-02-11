#!/usr/bin/env node

import { fetchTopStoryIds, fetchStoryDetail } from './api';
import { formatStories } from './formatter';

export async function main(): Promise<void> {
  try {
    const ids = await fetchTopStoryIds(10);
    const stories = await Promise.all(ids.map((id) => fetchStoryDetail(id)));
    const output = formatStories(stories);
    console.log(output);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    process.stderr.write(`Error: ${message}\n`);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}
