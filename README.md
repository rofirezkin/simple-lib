# simple-lib

This is a lightweight JavaScript utility library created for demonstration purposes.  It includes a few sample functions that you can use as a starting point for your own projects or to practise JavaScript code obfuscation.

## Features

The library exposes three functions:

- **calculateFee(amount, rate = 0.03)** – calculates a fee based on a given amount and an optional fee rate (defaults to 3%).  It returns the fee rounded to two decimal places.
- **greet(name)** – returns a friendly greeting for the provided name.
- **sum(numbers)** – returns the sum of an array of numbers.

## Usage

1. Install dependencies (specifically `javascript-obfuscator`) using npm:

```bash
npm install
```

2. Require the library in your project:

```js
const { calculateFee, greet, sum } = require('simple-lib');

console.log(calculateFee(100)); // 3
console.log(greet('Jane'));     // Hello, Jane!
console.log(sum([1, 2, 3]));    // 6
```

## Obfuscation

This project includes a script to obfuscate the source code using [`javascript-obfuscator`](https://github.com/javascript-obfuscator/javascript-obfuscator).  Running the following command will generate an obfuscated version of `index.js` as `index.obf.js` in the same directory:

```bash
npm run obfuscate
```

The script uses common obfuscation options such as control flow flattening and string array encoding.  Feel free to adjust these settings in the `package.json` script section.

## License

MIT