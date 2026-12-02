
import chunk from '../../src/chunk.js';

describe('chunk - Phase 1 based tests', () => {

  test('CH-01: splits an array with remaining elements', () => {
    expect(chunk([1, 2, 3, 4, 5], 2))
      .toEqual([[1, 2], [3, 4], [5]]);
  });

  test('CH-02: splits an array evenly', () => {
    expect(chunk([1, 2, 3, 4], 2))
      .toEqual([[1, 2], [3, 4]]);
  });

  test('CH-03: returns an empty array for empty input', () => {
    expect(chunk([], 3))
      .toEqual([]);
  });

});
