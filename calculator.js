function validateOperand(value, name) {
  if (value === null || value === undefined) {
    throw new Error(`Invalid input: ${name} must be a finite number`);
  }
  const num = Number(value);
  if (isNaN(num) || !isFinite(num)) {
    throw new Error(`Invalid input: ${name} must be a finite number`);
  }
  return num;
}

function addition(a, b) {
  const numA = validateOperand(a, 'first operand');
  const numB = validateOperand(b, 'second operand');
  return numA + numB;
}

function subtraction(a, b) {
  const numA = validateOperand(a, 'first operand');
  const numB = validateOperand(b, 'second operand');
  return numA - numB;
}

function multiplication(a, b) {
  const numA = validateOperand(a, 'first operand');
  const numB = validateOperand(b, 'second operand');
  return numA * numB;
}

function division(a, b) {
  const numA = validateOperand(a, 'first operand');
  const numB = validateOperand(b, 'second operand');
  if (numB === 0) {
    throw new Error('Division by zero is not allowed');
  }
  return numA / numB;
}

module.exports = {
  addition,
  subtraction,
  multiplication,
  division,
};

// CLI interface
if (require.main === module) {
  const args = process.argv.slice(2);

  if (args.length < 3) {
    console.error('Usage: node calculator.js <operation> <operand1> <operand2>');
    console.error('Operations: add, subtract, multiply, divide');
    process.exit(1);
  }

  const operation = args[0].toLowerCase();
  const operand1 = args[1];
  const operand2 = args[2];

  try {
    let result;
    switch (operation) {
      case 'add':
      case 'addition':
        result = addition(operand1, operand2);
        break;
      case 'subtract':
      case 'subtraction':
        result = subtraction(operand1, operand2);
        break;
      case 'multiply':
      case 'multiplication':
        result = multiplication(operand1, operand2);
        break;
      case 'divide':
      case 'division':
        result = division(operand1, operand2);
        break;
      default:
        console.error(`Unknown operation: ${operation}`);
        console.error('Operations: add, subtract, multiply, divide');
        process.exit(1);
    }
    console.log(result);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
}
