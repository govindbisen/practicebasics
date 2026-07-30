// Run in terminal: node script.js 5 10

// 1. Array destructuring to skip first two elements and grab inputs
const [, , rawVal1, rawVal2] = process.argv;

// 2. Arrow function syntax with implicit coercion using the unary plus (+) operator
const getSum = (a, b) => +a + +b;

// 3. Error handling for missing arguments
if (rawVal1 === undefined || rawVal2 === undefined) {
  console.error("Error: Please provide two numbers as arguments.");
  process.exit(1);
}

// 4. Input validation to ensure arguments are actual numbers
if (Number.isNaN(Number(rawVal1)) || Number.isNaN(Number(rawVal2))) {
  console.error("Error: Both arguments must be valid numbers.");
  process.exit(1);
}

// 5. Template literals for clean logging
console.log(`Input values: ${rawVal1}, ${rawVal2}`);
console.log(`Sum: ${getSum(rawVal1, rawVal2)}`);
