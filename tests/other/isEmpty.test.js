import isEmpty from '../../src/isEmpty.js';

describe('isEmpty - Unit tests', () => {

    test('IE-01: returns true for null', () => {
        expect(isEmpty(null)).toBe(true);
    });

    test('IE-02: returns true for a boolean', () => {
        expect(isEmpty(true)).toBe(true);
    });

    test('IE-03: returns true for a number', () => {
        expect(isEmpty(1)).toBe(true);
    });

    test('IE-04: returns true for an empty string', () => {
        expect(isEmpty('')).toBe(true);
    });

    test('IE-05: returns false for a non-empty string', () => {
        expect(isEmpty('abc')).toBe(false);
    });

    test('IE-06: returns true for an empty array', () => {
        expect(isEmpty([])).toBe(true);
    });

    test('IE-07: returns false for a non-empty array', () => {
        expect(isEmpty([1, 2, 3])).toBe(false);
    });

    test('IE-08: returns false for a product object', () => {
        expect(isEmpty({ name: 'apple', price: 2 })).toBe(false);
    });

    test('IE-09: returns true for an empty Map', () => {
        expect(isEmpty(new Map())).toBe(true);
    });

    test('IE-10: returns false for a non-empty Set', () => {
        expect(isEmpty(new Set(['fruit']))).toBe(false);
    });

});
