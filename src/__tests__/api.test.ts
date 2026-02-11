import { fetchTopStoryIds, fetchStoryDetail, Story } from '../api';

// Mock node-fetch
jest.mock('node-fetch', () => jest.fn());
import fetch from 'node-fetch';
const mockedFetch = fetch as unknown as jest.Mock;

describe('fetchTopStoryIds', () => {
  afterEach(() => {
    jest.resetAllMocks();
  });

  it('returns exactly `count` story IDs', async () => {
    const fakeIds = Array.from({ length: 500 }, (_, i) => 1000 + i);
    mockedFetch.mockResolvedValue({
      ok: true,
      json: async () => fakeIds,
    });

    const result = await fetchTopStoryIds(10);

    expect(result).toHaveLength(10);
    expect(result).toEqual(fakeIds.slice(0, 10));
    expect(mockedFetch).toHaveBeenCalledWith(
      'https://hacker-news.firebaseio.com/v0/topstories.json'
    );
  });

  it('returns fewer IDs if API returns fewer than requested', async () => {
    const fakeIds = [1, 2, 3];
    mockedFetch.mockResolvedValue({
      ok: true,
      json: async () => fakeIds,
    });

    const result = await fetchTopStoryIds(10);

    expect(result).toHaveLength(3);
    expect(result).toEqual([1, 2, 3]);
  });

  it('throws an error when the HTTP response is not ok', async () => {
    mockedFetch.mockResolvedValue({
      ok: false,
      status: 503,
    });

    await expect(fetchTopStoryIds(10)).rejects.toThrow(
      'Failed to fetch top stories: HTTP 503'
    );
  });
});

describe('fetchStoryDetail', () => {
  afterEach(() => {
    jest.resetAllMocks();
  });

  it('returns title and url from API response', async () => {
    mockedFetch.mockResolvedValue({
      ok: true,
      json: async () => ({
        title: 'Test Story',
        url: 'https://example.com/story',
      }),
    });

    const result: Story = await fetchStoryDetail(12345);

    expect(result).toEqual({
      title: 'Test Story',
      url: 'https://example.com/story',
    });
    expect(mockedFetch).toHaveBeenCalledWith(
      'https://hacker-news.firebaseio.com/v0/item/12345.json'
    );
  });

  it('falls back to HN item URL when url field is missing', async () => {
    mockedFetch.mockResolvedValue({
      ok: true,
      json: async () => ({
        title: 'Ask HN: Something?',
      }),
    });

    const result = await fetchStoryDetail(99999);

    expect(result).toEqual({
      title: 'Ask HN: Something?',
      url: 'https://news.ycombinator.com/item?id=99999',
    });
  });

  it('falls back to HN item URL when url field is null', async () => {
    mockedFetch.mockResolvedValue({
      ok: true,
      json: async () => ({
        title: 'Show HN: My Project',
        url: null,
      }),
    });

    const result = await fetchStoryDetail(55555);

    expect(result).toEqual({
      title: 'Show HN: My Project',
      url: 'https://news.ycombinator.com/item?id=55555',
    });
  });

  it('throws an error when HTTP response is not ok', async () => {
    mockedFetch.mockResolvedValue({
      ok: false,
      status: 404,
    });

    await expect(fetchStoryDetail(12345)).rejects.toThrow(
      'Failed to fetch story 12345: HTTP 404'
    );
  });
});
