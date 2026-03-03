#!/usr/bin/env node
// Node.js CLI Calculator App
// Supports: Addition (+), Subtraction (-), Multiplication (×), Division (÷)

// Node.js CLI Calculator App
// Supports: Addition (+), Subtraction (-), Multiplication (×), Division (÷)

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) throw new Error('Division by zero');
  return a / b;
}

function modulo(a, b) {
  if (b === 0) throw new Error('Division by zero');
  return a % b;
}

function power(base, exponent) {
  return Math.pow(base, exponent);
}

function squareRoot(n) {
  if (n < 0) throw new Error('Cannot take square root of negative number');
  return Math.sqrt(n);
}

module.exports = { add, subtract, multiply, divide, modulo, power, squareRoot };

if (require.main === module) {
  const readline = require('readline');
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  function askQuestion(query) {
    return new Promise(resolve => rl.question(query, resolve));
  }

  async function main() {
    console.log('Basic CLI Calculator');
    console.log('Supported operations: + (add), - (subtract), * (multiply), / (divide)');

    const num1 = parseFloat(await askQuestion('Enter first number: '));
    const operator = await askQuestion('Enter operation (+, -, *, /): ');
    const num2 = parseFloat(await askQuestion('Enter second number: '));

    let result;
    try {
      switch (operator) {
        case '+':
          result = add(num1, num2);
          break;
        case '-':
          result = subtract(num1, num2);
          break;
        case '*':
          result = multiply(num1, num2);
          break;
        case '/':
          result = divide(num1, num2);
          break;
        default:
          console.log('Invalid operator. Supported: +, -, *, /');
          rl.close();
          return;
      }
      console.log(`Result: ${result}`);
    } catch (err) {
      console.log('Error:', err.message);
    }
    rl.close();
  }

  main();
}
