
import chunk from '../../src/chunk.js';

describe('chunk - Phase 1 based tests', () => {

    test('CH-01: splits an array with remaining elements', () => {
        expect(chunk([1, 2, 3, 4, 5], 2))
            .toStrictEqual([[1, 2], [3, 4], [5]]);
    });

    test('CH-02: splits an evenly divisible array', () => {
        expect(chunk([1, 2, 3, 4], 2))
            .toStrictEqual([[1, 2], [3, 4]]);
    });

    test('CH-03: returns an empty array for an empty catalogue', () => {
        expect(chunk([], 3))
            .toStrictEqual([]);
    });

    test('CH-04: handles a single element with a larger chunk size', () => {
        expect(chunk([7], 3))
            .toStrictEqual([[7]]);
    });

    test('CH-05: splits an array into chunks of size one', () => {
        expect(chunk([1, 2, 3], 1))
            .toStrictEqual([[1], [2], [3]]);
    });

    test('CH-06: handles a chunk size larger than the array', () => {
        expect(chunk([1, 2, 3], 5))
            .toStrictEqual([[1, 2, 3]]);
    });

    test('CH-07: preserves string elements and their order', () => {
        expect(chunk(['a', 'b', 'c'], 2))
            .toStrictEqual([['a', 'b'], ['c']]);
    });

    test('CH-08: preserves falsy values and mixed data types', () => {
        expect(chunk([0, null, false], 2))
            .toStrictEqual([[0, null], [false]]);
    });

    // The source normalizes non-positive sizes to zero
    // and returns an empty array when size is below one.
    test('CH-09: returns an empty array for zero chunk size', () => {
        expect(chunk([1, 2, 3], 0))
            .toStrictEqual([]);
    });

    test('CH-10: returns an empty array for negative chunk size', () => {
        expect(chunk([1, 2, 3], -1))
            .toStrictEqual([]);
    });

});
