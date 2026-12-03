import countBy from '../../src/countBy.js';

describe('countBy - Unit tests', () => {

    test('CB-01: counts users by active status', () => {
        const users = [
            { user: 'George', active: true },
            { user: 'Matt', active: true },
            { user: 'Maria', active: false }
        ];

        const result = countBy(users, value => value.active);

        expect(result).toEqual({ true: 2, false: 1 });
    });

    test('CB-02: counts products with quantity more than 5', () => {
        const products = [
            { product: 'shoes', quantity: 2 },
            { product: 'boots', quantity: 15 },
            { product: 'gloves', quantity: 6 }
        ];

        const result = countBy(products, value => value.quantity > 5);

        expect(result).toEqual({ true: 2, false: 1 });
    });

    test('CB-03: counts products without a quality attribute under undefined', () => {
        const products = [
            { product: 'shoes', quantity: 2 },
            { product: 'boots', quantity: 15 },
            { product: 'gloves', quantity: 6 }
        ];

        const result = countBy(products, value => value.quality);

        expect(result).toEqual({ undefined: 3 });
    });

    test('CB-04: counts each unique product once', () => {
        const products = [
            { product: 'shoes' },
            { product: 'boots' },
            { product: 'gloves' }
        ];

        const result = countBy(products, value => value.product);

        expect(result).toEqual({ shoes: 1, boots: 1, gloves: 1 });
    });

    test('CB-05: counts repeated products', () => {
        const products = [
            { product: 'shoes' },
            { product: 'boots' },
            { product: 'shoes' }
        ];

        const result = countBy(products, value => value.product);

        expect(result).toEqual({ shoes: 2, boots: 1 });
    });

    test('CB-06: returns an empty object for an empty array', () => {
        expect(countBy([], value => value)).toEqual({});
    });

    test('CB-07: returns an empty object for a null collection', () => {
        expect(countBy(null, value => value)).toEqual({});
    });

    test('CB-08: counts matching and non-matching values in a mixed array', () => {
        const result = countBy([1, 2, 'abc', 2], value => value === 2);

        expect(result).toEqual({ true: 2, false: 2 });
    });

});
