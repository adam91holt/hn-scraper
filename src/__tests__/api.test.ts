import { fetchTopStoryIds } from '../api';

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
