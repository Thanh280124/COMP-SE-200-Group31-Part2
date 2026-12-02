
import toNumber from '../../src/toNumber.js';

describe('toNumber - Phase 1 based tests', () => {

    test('TN-01: converts a decimal price string', () => {
        expect(toNumber('12.50')).toBe(12.5);
    });

    test('TN-02: preserves numeric zero', () => {
        expect(toNumber(0)).toBe(0);
    });

    test('TN-03: converts a negative numeric string', () => {
        expect(toNumber('-3')).toBe(-3);
    });

    test('TN-04: converts a numeric string with surrounding whitespace', () => {
        expect(toNumber('  42  ')).toBe(42);
    });

    test('TN-05: returns NaN for malformed numeric text', () => {
        expect(Number.isNaN(toNumber('abc'))).toBe(true);
    });

    test('TN-06: converts an empty string to zero', () => {
        expect(toNumber('')).toBe(0);
    });

    test('TN-07: converts null to zero', () => {
        expect(toNumber(null)).toBe(0);
    });

    test('TN-08: converts boolean true to one', () => {
        expect(toNumber(true)).toBe(1);
    });

    test('TN-09: converts a hexadecimal string', () => {
        expect(toNumber('0x10')).toBe(16);
    });

    test('TN-10: preserves decimal precision without currency rounding', () => {
        expect(toNumber('1.234')).toBe(1.234);
    });

    test('TN-11: converts the Infinity string', () => {
        expect(toNumber('Infinity')).toBe(Infinity);
    });

    // A single-element numeric array follows JavaScript
    // object-to-primitive and numeric conversion semantics.
    test('TN-12: converts an array containing a numeric string', () => {
        expect(toNumber(['7'])).toBe(7);
    });

});
