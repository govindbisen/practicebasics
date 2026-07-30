const [, , value] = process.argv;
// node .\02_even_or_oddV1.js 10  ===[ese chalana hai]

// browser
// const value = Number(prompt("Enter a number:"));

console.log(value);
isNaN(value)
  ? console.log("Retype number value")
  : console.log("value is okay!");

value % 2 === 0 ? console.log("Even") : console.log("Odd");
