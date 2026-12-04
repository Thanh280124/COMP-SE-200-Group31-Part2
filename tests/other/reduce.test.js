import reduce from '../../src/reduce.js';

describe('reduce - Unit tests', () => {

    test('RD-01: sums numbers starting from an initial value', () => {
        const result = reduce([1, 2, 3], (sum, value) => sum + value, 0);

        expect(result).toBe(6);
    });

    test('RD-02: returns the initial value for an empty array', () => {
        const result = reduce([], (sum, value) => sum + value, 0);

        expect(result).toBe(0);
    });

    test('RD-03: sums the total price of products', () =>{
        const cart = [{ product: 'shoe', price: 3, qty: 2 }, {product: 'shirt', price: 1, qty: 3 }]
        const result = reduce(cart, (total, item) => total + item.price * item.qty, 0);

        expect(result).toBe(9);
    });

    test('RD-04: adds product totals on top of an initial tax amount', () =>{
        const  tax = 1
        const cart = [{ product: 'shoe', price: 3, qty: 2 }, {product: 'shirt', price: 1, qty: 3 }]
        const result = reduce(cart, (total, item) => total + item.price * item.qty, tax);

        expect(result).toBe(10);
    });

    test('RD-05: concatenates strings from left to right', () => {
        const concat = (text, letter) => text + letter;

        const result = reduce(['u', 's', 'e', 'r'], concat, '');

        expect(result).toBe('user');
    });

    test('RD-06: groups the keys of an object by their value', () => {
        const result = reduce({ a: 4, b: 7, c: 4 }, (groups, value, key) => {
            (groups[value] || (groups[value] = [])).push(key);
            return groups;
        }, {});

        expect(result).toEqual({ 4: ['a', 'c'], 7: ['b'] });
    });

});
