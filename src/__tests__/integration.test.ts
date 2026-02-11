import fetch from 'node-fetch';
import { main } from '../index';

const { Response } = jest.requireActual('node-fetch') as typeof import('node-fetch');

jest.mock('node-fetch', () => jest.fn());

const mockedFetch = fetch as unknown as jest.Mock;

describe('CLI integration', () => {
  let logSpy: jest.SpyInstance;
  let stderrSpy: jest.SpyInstance;
  let exitSpy: jest.SpyInstance;

  beforeEach(() => {
    logSpy = jest.spyOn(console, 'log').mockImplementation();
    stderrSpy = jest.spyOn(process.stderr, 'write').mockImplementation(() => true);
    exitSpy = jest.spyOn(process, 'exit').mockImplementation((() => {}) as any);
    mockedFetch.mockReset();
  });

  afterEach(() => {
    logSpy.mockRestore();
    stderrSpy.mockRestore();
    exitSpy.mockRestore();
  });

  it('fetches top 10 stories and prints numbered list', async () => {
    const storyIds = [1, 2, 3];

    mockedFetch.mockImplementation((url: string) => {
      if (url.includes('topstories')) {
        return Promise.resolve(new Response(JSON.stringify(storyIds), { status: 200 }));
      }
      const id = url.match(/item\/(\d+)/)?.[1];
      return Promise.resolve(
        new Response(
          JSON.stringify({ title: `Story ${id}`, url: `https://example.com/${id}` }),
          { status: 200 }
        )
      );
    });

    await main();

    expect(logSpy).toHaveBeenCalledTimes(1);
    const output = logSpy.mock.calls[0][0] as string;
    expect(output).toContain('1.');
    expect(output).toContain('2.');
    expect(output).toContain('3.');
    expect(output).toContain('Story 1');
    expect(output).toContain('https://example.com/1');
  });

  it('handles fetch errors gracefully', async () => {
    mockedFetch.mockRejectedValue(new Error('Network error'));

    await main();

    expect(stderrSpy).toHaveBeenCalledWith(expect.stringContaining('Network error'));
    expect(exitSpy).toHaveBeenCalledWith(1);
    expect(logSpy).not.toHaveBeenCalled();
  });

  it('handles HTTP errors gracefully', async () => {
    mockedFetch.mockResolvedValue(new Response('', { status: 500 }));

    await main();

    expect(stderrSpy).toHaveBeenCalledWith(expect.stringContaining('Error'));
    expect(exitSpy).toHaveBeenCalledWith(1);
  });
});
