# Create applications with the Copilot CLI

<img src="https://octodex.github.com/images/Professortocat_v2.png" align="right" height="200px" />

Hey dineshm-dev!

Mona here. I'm done preparing your exercise. Hope you enjoy! 💚

Remember, it's self-paced so feel free to take a break! ☕️

[![](https://img.shields.io/badge/Go%20to%20Exercise-%E2%86%92-1f883d?style=for-the-badge&logo=github&labelColor=197935)](https://github.com/dineshm-dev/skills-create-applications-with-the-copilot-cli/issues/1)

---

## Node.js CLI Calculator

A command-line calculator application supporting basic arithmetic operations directly in the terminal.

### How to Run

```bash
node calculator.js <number1> <operation> <number2>
# OR
node calculator.js <operation> <number1> <number2>
```

### Supported Operations

- **Addition**: `+`, `add`, `addition`
- **Subtraction**: `-`, `subtract`, `subtraction`
- **Multiplication**: `*`, `multiply`, `multiplication` (quote `"*"` in shell environments)
- **Division**: `/`, `divide`, `division`

### Example Commands & Expected Output

| Case | Command | Expected Output |
| --- | --- | --- |
| **Addition** | `node calculator.js 10 + 5` | `15` |
| **Subtraction** | `node calculator.js 10 - 5` | `5` |
| **Multiplication** | `node calculator.js 10 "*" 5` | `50` |
| **Division** | `node calculator.js 10 / 5` | `2` |
| **Division by zero** | `node calculator.js 10 / 0` | `Error: Division by zero is not allowed.` |
| **Invalid operation** | `node calculator.js 10 % 5` | `Error: Invalid operation '%'. Supported operations: +, -, *, /, add, subtract, multiply, divide.` |

### Running Tests

Execute the unit test suite with Node's native test runner:
```bash
node --test src/tests/calculator.test.js
```
