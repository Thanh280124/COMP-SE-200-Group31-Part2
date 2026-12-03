import add from '../../src/add.js';

describe('add - Unit tests', () => {

    test('AD-01: returns 5 for 2 + 3', () => {
        expect(add(2, 3))
            .toBe(5);
    });

    test('AD-02: returns -5 for -2 + -3', () => {
        expect(add(-2, -3))
            .toBe(-5);
    });

    test('AD-03: returns -1 for 2 + -3', () => {
        expect(add(2, -3))
            .toBe(-1);
    });

    test('AD-04: returns 1 for -2 + 3', () => {
        expect(add(-2, 3))
            .toBe(1);
    });

    test('AD-05: returns 0 for 0 + 0', () => {
        expect(add(0, 0))
            .toBe(0);
    });

    test('AD-06: returns 5 for 0 + 5', () => {
        expect(add(0, 5))
            .toBe(5);
    });

    test('AD-07: returns -5 for 0 + -5', () => {
        expect(add(0, -5))
            .toBe(-5);
    });

    test("AD-08: returns 5 for '2' + '3'", () => {
        expect(add('2', '3'))
            .toBe(5);
    });

    test("AD-09: returns 5 for '2' + 3", () => {
        expect(add('2', 3))
            .toBe(5);
    });

    test("AD-10: returns 5 for 2 + 3", () => {
        expect(add(2, '3'))
            .toBe(5);
    });

    test("AD-11: returns error for 'two' + 3", () => {
        expect(() => add('two', 3)).toThrow()
    });

    test("AD-12: returns error for 2 + 'three'", () => {
        expect(() => add(2, 'three')).toThrow()
    });

    test("AD-13: returns 5.5 for 2 + 3.5", () => {
        expect(add(2, 3.5))
            .toBe(5.5);
    });

});