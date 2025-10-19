// A simple JavaScript library with a few utility functions.
// You can obfuscate this file using javascript-obfuscator or a bundler.

/**
 * Calculate a fee based on an amount and an optional rate.
 *
 * @param {number} amount - The principal amount.
 * @param {number} [rate=0.03] - The fee rate (defaults to 3%).
 * @returns {number} The calculated fee rounded to two decimals.
 */
function calculateFee(amount, rate = 0.03) {
  if (typeof amount !== 'number' || typeof rate !== 'number') {
    throw new TypeError('Both amount and rate must be numbers');
  }
  return Number((amount * rate).toFixed(2));
}

/**
 * Greet a user with a friendly message.
 *
 * @param {string} name - The name to greet.
 * @returns {string} A greeting message.
 */
function greet(name) {
  if (typeof name !== 'string') {
    throw new TypeError('Name must be a string');
  }
  return `Hello, ${name}!`;
}

/**
 * Sum an array of numbers.
 *
 * @param {number[]} numbers - An array of numbers to sum.
 * @returns {number} The total of the numbers.
 */
function sum(numbers) {
  if (!Array.isArray(numbers)) {
    throw new TypeError('Argument must be an array of numbers');
  }
  return numbers.reduce((acc, n) => acc + n, 0);
}

module.exports = {
  calculateFee,
  greet,
  sum,
};