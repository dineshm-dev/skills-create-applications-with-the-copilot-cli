#!/usr/bin/env node

const { addition, subtraction, multiplication, division } = require('./src/calculator');

function parseArgs(args) {
  if (args.length < 3) {
    return { error: "Error: Missing arguments. Usage: node calculator.js <num1> <operation> <num2>" };
  }

  const [arg1, arg2, arg3] = args;

  let num1, num2, op;

  // Determine argument order: "10 + 5" vs "add 10 5"
  if (!isNaN(Number(arg1)) && !isNaN(Number(arg3))) {
    num1 = Number(arg1);
    op = arg2;
    num2 = Number(arg3);
  } else if (!isNaN(Number(arg2)) && !isNaN(Number(arg3))) {
    op = arg1;
    num1 = Number(arg2);
    num2 = Number(arg3);
  } else {
    return { error: "Error: Invalid numeric arguments. Please provide valid numbers." };
  }

  if (isNaN(num1) || isNaN(num2)) {
    return { error: "Error: Invalid numeric arguments. Please provide valid numbers." };
  }

  const normalizedOp = String(op).toLowerCase();

  switch (normalizedOp) {
    case '+':
    case 'add':
    case 'addition':
    case 'plus':
      return { result: addition(num1, num2) };

    case '-':
    case 'subtract':
    case 'subtraction':
    case 'minus':
      return { result: subtraction(num1, num2) };

    case '*':
    case 'x':
    case 'multiply':
    case 'multiplication':
    case 'times':
      return { result: multiplication(num1, num2) };

    case '/':
    case 'divide':
    case 'division':
      try {
        return { result: division(num1, num2) };
      } catch (err) {
        return { error: `Error: ${err.message}` };
      }

    default:
      return { error: `Error: Invalid operation '${op}'. Supported operations: +, -, *, /, add, subtract, multiply, divide.` };
  }
}

function run() {
  const args = process.argv.slice(2);
  const outcome = parseArgs(args);

  if (outcome.error) {
    console.error(outcome.error);
    process.exit(1);
  } else {
    console.log(outcome.result);
  }
}

if (require.main === module) {
  run();
}

module.exports = { parseArgs };
