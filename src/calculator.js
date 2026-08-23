#!/usr/bin/env node

/**
 * Simple Node.js CLI calculator.
 *
 * Supports the four basic math operations:
 *   - add       Addition (a + b)
 *   - subtract  Subtraction (a - b)
 *   - multiply  Multiplication (a * b)
 *   - divide    Division (a / b), handled gracefully for division by zero
 *
 * Usage:
 *   node calculator.js <operation> <a> <b>
 *
 * Example:
 *   node calculator.js add 5 3
 *   # Output: 8
 */

// Addition: returns the sum of two numbers
function add(a, b) {
  return a + b;
}

// Subtraction: returns the difference between two numbers
function subtract(a, b) {
  return a - b;
}

// Multiplication: returns the product of two numbers
function multiply(a, b) {
  return a * b;
}

// Division: returns the quotient of two numbers, guarding against division by zero
function divide(a, b) {
  if (b === 0) {
    throw new Error('Division by zero is not allowed');
  }
  return a / b;
}

const operations = {
  add,
  subtract,
  multiply,
  divide,
};

// Runs the calculator when invoked directly from the command line
function main(argv) {
  const [operation, rawA, rawB] = argv;

  if (!operation || rawA === undefined || rawB === undefined) {
    console.error('Usage: node calculator.js <add|subtract|multiply|divide> <a> <b>');
    process.exitCode = 1;
    return;
  }

  const fn = operations[operation];
  if (!fn) {
    console.error(`Unknown operation: ${operation}`);
    console.error('Supported operations: add, subtract, multiply, divide');
    process.exitCode = 1;
    return;
  }

  const a = Number(rawA);
  const b = Number(rawB);

  if (Number.isNaN(a) || Number.isNaN(b)) {
    console.error('Both arguments must be valid numbers');
    process.exitCode = 1;
    return;
  }

  try {
    console.log(fn(a, b));
  } catch (err) {
    console.error(err.message);
    process.exitCode = 1;
  }
}

if (require.main === module) {
  main(process.argv.slice(2));
}

module.exports = { add, subtract, multiply, divide };
