
import toNumber from '../../src/toNumber.js';

describe('toNumber - Phase 1 based tests', () => {

  test('TN-01: converts a decimal string to a number', () => {
    expect(toNumber('12.50')).toBe(12.5);
  });

  test('TN-02: preserves numeric zero', () => {
    expect(toNumber(0)).toBe(0);
  });

  test('TN-03: converts a negative numeric string', () => {
    expect(toNumber('-3')).toBe(-3);
  });

});
