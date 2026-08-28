const test = require('node:test');
const assert = require('node:assert/strict');
const { addition, subtraction, multiplication, division } = require('../calculator');

test('addition function adds two numbers correctly', () => {
  assert.equal(addition(5, 3), 8);
  assert.equal(addition(-1, 1), 0);
  assert.equal(addition(-2, -3), -5);
});

test('subtraction function subtracts two numbers correctly', () => {
  assert.equal(subtraction(10, 4), 6);
  assert.equal(subtraction(5, 10), -5);
  assert.equal(subtraction(-2, -3), 1);
});

test('multiplication function multiplies two numbers correctly', () => {
  assert.equal(multiplication(6, 7), 42);
  assert.equal(multiplication(-2, 4), -8);
  assert.equal(multiplication(0, 100), 0);
});

test('division function divides two numbers correctly', () => {
  assert.equal(division(20, 4), 5);
  assert.equal(division(7, 2), 3.5);
});

test('division by zero throws an error', () => {
  assert.throws(() => {
    division(10, 0);
  }, {
    name: 'Error',
    message: 'Division by zero is not allowed.'
  });
});
