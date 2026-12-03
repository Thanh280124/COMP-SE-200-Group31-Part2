import filter from '../../src/filter.js';

describe('filter - Unit tests', () => {

    test('FI-01: returns only numbers greater than 2', () => {
        expect(filter([1, 2, 3, 4], x => x > 2))
            .toStrictEqual([3, 4]);
    });

    test('FI-02: returns only numbers greater or equal to 2', () => {
        expect(filter([1, 2, 3, 4], x => x >= 2))
            .toStrictEqual([2, 3, 4]);
    });

    test('FI-03: returns only the number that equals to 2', () => {
        expect(filter([1, 2, 3, 4], x => x == 2))
            .toStrictEqual([2]);
    });

    test('FI-04: returns only numbers greater than 0', () => {
        expect(filter([1, 2, 3, 4], x => x > 0))
            .toStrictEqual([1, 2, 3, 4]);
    });

    test('FI-05: returns only numbers lower than 0', () => {
        expect(filter([-1, -2, 3, 4], x => x < 0))
            .toStrictEqual([-1, -2]);
    });

    test('FI-06: returns empty list [] if there is no match', () => {
        expect(filter([-1, -2, 3, 4], x => x > 10))
            .toStrictEqual([]);
    });

    test('FI-07: filters strings by length', () => {
        expect(filter(['apple', 'fig', 'banana'], s => s.length > 3))
            .toStrictEqual(['apple', 'banana']);
    });

    test('FI-08: filters products by price', () => {
        const products = [
            { name: 'apple', price: 2 },
            { name: 'cheese', price: 8 }
        ];

        expect(filter(products, p => p.price < 5))
            .toStrictEqual([{ name: 'apple', price: 2 }]);
    });

    test('FI-09: returns [] for an empty array', () => {
        expect(filter([], x => x > 0))
            .toStrictEqual([]);
    });

});
