import { main } from '../index';

describe('project setup', () => {
  it('main is a function', () => {
    expect(typeof main).toBe('function');
  });

  it('main logs Hello HN', () => {
    const spy = jest.spyOn(console, 'log').mockImplementation();
    main();
    expect(spy).toHaveBeenCalledWith('Hello HN');
    spy.mockRestore();
  });
});
