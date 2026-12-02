
import chunk from '../../src/chunk.js';

describe('chunk - AI-generated tests', () => {

    test('AI-CH-01: uses a default chunk size of one', () => {
        expect(chunk([10, 20, 30]))
            .toStrictEqual([[10], [20], [30]]);
    });

    test('AI-CH-02: returns one chunk when size equals array length', () => {
        expect(chunk([1, 2, 3], 3))
            .toStrictEqual([[1, 2, 3]]);
    });

    test('AI-CH-03: truncates a fractional chunk size', () => {
        expect(chunk([1, 2, 3, 4], 2.9))
            .toStrictEqual([[1, 2], [3, 4]]);
    });

    test('AI-CH-04: handles null input', () => {
        expect(chunk(null, 2))
            .toStrictEqual([]);
    });

    test('AI-CH-05: handles undefined input', () => {
        expect(chunk(undefined, 2))
            .toStrictEqual([]);
    });

    test('AI-CH-06: handles NaN as chunk size', () => {
        expect(chunk([1, 2, 3], NaN))
            .toStrictEqual([]);
    });

    test('AI-CH-07: handles numeric string chunk size', () => {
        expect(chunk([1, 2, 3, 4], '2'))
            .toStrictEqual([[1, 2], [3, 4]]);
    });

    test('AI-CH-08: preserves nested arrays', () => {
        const input = [[1, 2], [3, 4], [5, 6]];

        expect(chunk(input, 3))
            .toStrictEqual([[[1, 2], [3, 4], [5, 6]]]);
    });

    test('AI-CH-09: preserves object references', () => {
        const first = { id: 1 };
        const second = { id: 2 };

        const result = chunk([first, second], 2);

        expect(result[0][0]).toBe(first);
        expect(result[0][1]).toBe(second);
    });

    test('AI-CH-10: does not mutate the original array', () => {
        const input = [1, 2, 3, 4];
        const original = [...input];

        chunk(input, 2);

        expect(input).toStrictEqual(original);
    });

    test('AI-CH-11: preserves duplicate elements', () => {
        expect(chunk([5, 5, 5, 5], 2))
            .toStrictEqual([[5, 5], [5, 5]]);
    });

    test('AI-CH-12: preserves all elements when chunks are flattened', () => {
        const input = [10, 20, 30, 40, 50, 60];

        expect(chunk(input, 2).flat())
            .toStrictEqual(input);
    });

});
