import every from '../../src/every.js';

describe('every - Unit tests', () => {

    test('EV-01: returns false when one element is falsy', () => {
        const result = every([true, 1, null, 'yes'], Boolean);

        expect(result).toBe(false);
    });

    test('EV-02: returns true for a null collection', () => {
        const result = every(null, Boolean);

        expect(result).toBe(true);
    });

    test('EV-03: returns true when all elements match the predicate', () => {
        const result = every([2, 4, 6], (value) => value % 2 === 0);

        expect(result).toBe(true);
    });

    test('EV-04: returns false when one or more elements do not match the predicate', () => {
        const result = every([2, 4, 6, 7], (value) => value % 2 === 0);

        expect(result).toBe(false);
    });

    test('EV-05: returns true for an empty array', () => {
        const result = every([], Boolean);

        expect(result).toBe(true);
    });

    test('EV-06: returns true when all elements are truthy', () => {
        const result = every([true, 1, 'yes'], Boolean);

        expect(result).toBe(true);
    });

    test('EV-07: returns false when a product has no price', () => {
        const products = [{ product: 'Shoe', price: 4 }, { product: 'Shirt', price: null }];

        const result = every(products, (p) => p.price != null);

        expect(result).toBe(false);
    });

    test('EV-08: returns false when no product has a price', () => {
        const products = [{ product: 'Shoe', price: null }, { product: 'Shirt' }];

        const result = every(products, (p) => p.price != null);

        expect(result).toBe(false);
    });

    test('EV-09: returns true when all products have prices', () => {
        const products = [{ product: 'Shoe', price: 4 }, { product: 'Shirt', price: 2 }];

        const result = every(products, (p) => p.price != null);

        expect(result).toBe(true);
    });

});
