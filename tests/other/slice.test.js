
import slice from '../../src/slice.js';

describe('slice - Unit tests', () => {

    test('SL-01: returns elements between start and end', () => {
        expect(slice([1, 2, 3, 4], 1, 3))
            .toStrictEqual([2, 3]);
    });

    test('SL-02: returns elements from start to the end', () => {
        expect(slice([1, 2, 3, 4], 2))
            .toStrictEqual([3, 4]);
    });

    test('SL-03: returns all elements with default indexes', () => {
        expect(slice([1, 2, 3, 4]))
            .toStrictEqual([1, 2, 3, 4]);
    });

    test('SL-04: handles an empty array', () => {
        expect(slice([], 0, 2))
            .toStrictEqual([]);
    });

    test('SL-05: handles null input', () => {
        expect(slice(null, 0, 2))
            .toStrictEqual([]);
    });

    test('SL-06: handles undefined input', () => {
        expect(slice(undefined))
            .toStrictEqual([]);
    });

    test('SL-07: handles a negative start index', () => {
        expect(slice([1, 2, 3, 4], -2))
            .toStrictEqual([3, 4]);
    });

    test('SL-08: handles a negative end index', () => {
        expect(slice([1, 2, 3, 4], 0, -1))
            .toStrictEqual([1, 2, 3]);
    });

    test('SL-09: handles negative start and end indexes', () => {
        expect(slice([1, 2, 3, 4], -3, -1))
            .toStrictEqual([2, 3]);
    });

    test('SL-10: clamps a negative start beyond array length', () => {
        expect(slice([1, 2, 3], -10))
            .toStrictEqual([1, 2, 3]);
    });

    test('SL-11: clamps an end index beyond array length', () => {
        expect(slice([1, 2, 3], 0, 5))
            .toStrictEqual([1, 2, 3]);
    });

    test('SL-12: handles a start index beyond array length', () => {
        expect(slice([1, 2, 3], 5))
            .toStrictEqual([]);
    });

    test('SL-13: returns an empty array when start equals end', () => {
        expect(slice([1, 2, 3], 1, 1))
            .toStrictEqual([]);
    });

    test('SL-14: returns an empty array when start exceeds end', () => {
        expect(slice([1, 2, 3], 2, 1))
            .toStrictEqual([]);
    });

    test('SL-15: preserves mixed values and their order', () => {
        expect(slice([0, null, false, 'a'], 0, 3))
            .toStrictEqual([0, null, false]);
    });

    test('SL-16: does not mutate the original array', () => {
        const input = [1, 2, 3, 4];
        const original = [...input];

        slice(input, 1, 3);

        expect(input).toStrictEqual(original);
    });

});
