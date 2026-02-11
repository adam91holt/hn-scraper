import { Story } from './api';

export function formatStories(stories: Story[]): string {
  if (stories.length === 0) {
    return '';
  }

  return stories
    .map((story, index) => `${index + 1}. ${story.title}\n   ${story.url}`)
    .join('\n');
}
