
import toNumber from '../../src/toNumber.js';

describe('toNumber - AI-generated tests', () => {

    test('AI-TN-01: converts a binary string', () => {
        expect(toNumber('0b1010')).toBe(10);
    });

    test('AI-TN-02: converts an octal string', () => {
        expect(toNumber('0o17')).toBe(15);
    });

    test('AI-TN-03: rejects a signed hexadecimal string', () => {
        expect(Number.isNaN(toNumber('-0x10'))).toBe(true);
    });

    test('AI-TN-04: returns NaN for a Symbol', () => {
        expect(Number.isNaN(toNumber(Symbol('price'))))
            .toBe(true);
    });

    test('AI-TN-05: converts undefined to NaN', () => {
        expect(Number.isNaN(toNumber(undefined))).toBe(true);
    });

    test('AI-TN-06: converts boolean false to zero', () => {
        expect(toNumber(false)).toBe(0);
    });

    test('AI-TN-07: preserves negative zero', () => {
        expect(Object.is(toNumber(-0), -0)).toBe(true);
    });

    test('AI-TN-08: converts scientific notation', () => {
        expect(toNumber('1.5e3')).toBe(1500);
    });

    test('AI-TN-09: converts an object using valueOf', () => {
        const input = {
            valueOf() {
                return 25;
            }
        };

        expect(toNumber(input)).toBe(25);
    });

    test('AI-TN-10: converts an object using toString', () => {
        const input = {
            toString() {
                return '42.5';
            }
        };

        expect(toNumber(input)).toBe(42.5);
    });

    test('AI-TN-11: returns NaN for a multi-element array', () => {
        expect(Number.isNaN(toNumber([1, 2]))).toBe(true);
    });

    test('AI-TN-12: preserves Number.MAX_VALUE', () => {
        expect(toNumber(Number.MAX_VALUE))
            .toBe(Number.MAX_VALUE);
    });

});
