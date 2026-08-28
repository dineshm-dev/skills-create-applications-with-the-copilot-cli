/**
 * Core calculator module supporting basic arithmetic operations.
 * Operations: addition, subtraction, multiplication, division.
 */

/**
 * Performs addition of two numbers.
 * @param {number} a
 * @param {number} b
 * @returns {number}
 */
function addition(a, b) {
  return a + b;
}

/**
 * Performs subtraction of two numbers.
 * @param {number} a
 * @param {number} b
 * @returns {number}
 */
function subtraction(a, b) {
  return a - b;
}

/**
 * Performs multiplication of two numbers.
 * @param {number} a
 * @param {number} b
 * @returns {number}
 */
function multiplication(a, b) {
  return a * b;
}

/**
 * Performs division of two numbers.
 * @param {number} a
 * @param {number} b
 * @returns {number}
 */
function division(a, b) {
  if (b === 0) {
    throw new Error("Division by zero is not allowed.");
  }
  return a / b;
}

module.exports = {
  addition,
  subtraction,
  multiplication,
  division,
  // Aliases for convenience
  add: addition,
  subtract: subtraction,
  multiply: multiplication,
  divide: division
};
