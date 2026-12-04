import defaultTo from '../../src/defaultTo.js';

describe('defaultTo - Unit tests', () => {

    test('DT-01: returns the value when it is defined', () => {
        const result = defaultTo(1, 10);

        expect(result).toBe(1);
    });

    test('DT-02: keeps zero instead of the default value', () => {
        const result = defaultTo(0, 10);

        expect(result).toBe(0);
    });

    test('DT-03: keeps false instead of the default value', () => {
        const result = defaultTo(false, true);

        expect(result).toBe(false);
    });

    test('DT-04: keeps an empty string instead of the default value', () => {
        const result = defaultTo('', 'abc');

        expect(result).toBe('');
    });

    test('DT-05: returns the default value when the value is undefined', () => {
        const result = defaultTo(undefined, 10);

        expect(result).toBe(10);
    });

    test('DT-06: returns the default value when the value is null', () => {
        const result = defaultTo(null, 10);

        expect(result).toBe(10);
    });

    test('DT-07: returns the default value when the value is NaN', () => {
        const result = defaultTo(NaN, 10);

        expect(result).toBe(10);
    });

});
