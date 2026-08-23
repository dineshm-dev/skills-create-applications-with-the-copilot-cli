/**
 * Unit tests for the calculator functions in src/calculator.js.
 *
 * Covers the four basic math operations shown in
 * images/calc-basic-operations.png (add, subtract, multiply, divide),
 * plus additional edge cases such as negative numbers, decimals,
 * and division by zero.
 */

const { add, subtract, multiply, divide } = require('../calculator');

describe('add', () => {
  test('2 + 3 = 5 (example from image)', () => {
    expect(add(2, 3)).toBe(5);
  });

  test('adds two positive numbers', () => {
    expect(add(10, 15)).toBe(25);
  });

  test('adds negative numbers', () => {
    expect(add(-5, -7)).toBe(-12);
  });

  test('adds a positive and a negative number', () => {
    expect(add(10, -4)).toBe(6);
  });

  test('adds decimal numbers', () => {
    expect(add(1.5, 2.25)).toBeCloseTo(3.75);
  });

  test('adding zero returns the other operand', () => {
    expect(add(0, 42)).toBe(42);
  });
});

describe('subtract', () => {
  test('10 - 4 = 6 (example from image)', () => {
    expect(subtract(10, 4)).toBe(6);
  });

  test('subtracts two positive numbers', () => {
    expect(subtract(20, 8)).toBe(12);
  });

  test('subtracting a larger number yields a negative result', () => {
    expect(subtract(4, 10)).toBe(-6);
  });

  test('subtracts negative numbers', () => {
    expect(subtract(-5, -3)).toBe(-2);
  });

  test('subtracts decimal numbers', () => {
    expect(subtract(5.5, 2.2)).toBeCloseTo(3.3);
  });

  test('subtracting zero returns the same operand', () => {
    expect(subtract(9, 0)).toBe(9);
  });
});

describe('multiply', () => {
  test('45 * 2 = 90 (example from image)', () => {
    expect(multiply(45, 2)).toBe(90);
  });

  test('multiplies two positive numbers', () => {
    expect(multiply(6, 7)).toBe(42);
  });

  test('multiplying by zero returns zero', () => {
    expect(multiply(100, 0)).toBe(0);
  });

  test('multiplies negative numbers to yield a positive result', () => {
    expect(multiply(-3, -4)).toBe(12);
  });

  test('multiplying a positive and negative number yields a negative result', () => {
    expect(multiply(-3, 4)).toBe(-12);
  });

  test('multiplies decimal numbers', () => {
    expect(multiply(1.5, 2)).toBeCloseTo(3);
  });
});

describe('divide', () => {
  test('20 / 5 = 4 (example from image)', () => {
    expect(divide(20, 5)).toBe(4);
  });

  test('divides two positive numbers', () => {
    expect(divide(100, 4)).toBe(25);
  });

  test('divides negative numbers to yield a positive result', () => {
    expect(divide(-10, -2)).toBe(5);
  });

  test('dividing a positive by a negative number yields a negative result', () => {
    expect(divide(10, -2)).toBe(-5);
  });

  test('divides decimal numbers', () => {
    expect(divide(7.5, 2.5)).toBeCloseTo(3);
  });

  test('dividing zero by a non-zero number returns zero', () => {
    expect(divide(0, 5)).toBe(0);
  });

  test('throws an error when dividing by zero', () => {
    expect(() => divide(5, 0)).toThrow('Division by zero is not allowed');
  });
});
