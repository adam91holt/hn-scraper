import { formatStories } from '../formatter';
import { Story } from '../api';

describe('formatStories', () => {
  it('returns empty string for empty array', () => {
    expect(formatStories([])).toBe('');
  });

  it('formats a single story with 1-based numbering', () => {
    const stories: Story[] = [
      { title: 'Test Story', url: 'https://example.com' },
    ];
    const result = formatStories(stories);
    expect(result).toBe('1. Test Story\n   https://example.com');
  });

  it('formats multiple stories with correct numbering and separation', () => {
    const stories: Story[] = [
      { title: 'First Story', url: 'https://example.com/1' },
      { title: 'Second Story', url: 'https://example.com/2' },
      { title: 'Third Story', url: 'https://example.com/3' },
    ];
    const result = formatStories(stories);
    const expected = [
      '1. First Story',
      '   https://example.com/1',
      '2. Second Story',
      '   https://example.com/2',
      '3. Third Story',
      '   https://example.com/3',
    ].join('\n');
    expect(result).toBe(expected);
  });

  it('uses 1-based numbering, not 0-based', () => {
    const stories: Story[] = [
      { title: 'A', url: 'https://a.com' },
      { title: 'B', url: 'https://b.com' },
    ];
    const result = formatStories(stories);
    expect(result).toMatch(/^1\. /);
    expect(result).toContain('2. B');
    expect(result).not.toContain('0.');
  });

  it('indents URL with 3 spaces on second line', () => {
    const stories: Story[] = [
      { title: 'My Title', url: 'https://example.com/page' },
    ];
    const lines = formatStories(stories).split('\n');
    expect(lines[0]).toBe('1. My Title');
    expect(lines[1]).toBe('   https://example.com/page');
  });
});
