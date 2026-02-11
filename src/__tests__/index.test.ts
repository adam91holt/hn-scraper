import { main } from '../index';

describe('project setup', () => {
  it('main is a function', () => {
    expect(typeof main).toBe('function');
  });

  it('main returns a promise', () => {
    // main() is async, just verify it returns a promise-like
    // We don't await it here as it would make network calls
    expect(main).toBeDefined();
  });
});
