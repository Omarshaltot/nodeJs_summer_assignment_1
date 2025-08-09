// 4. Custom Module - Using math.js in a separate file
const math = require("./math");

console.log("=== Math Module Test ===");
console.log("Addition: 5 + 3 =", math.add(5, 3));
console.log("Subtraction: 5 - 3 =", math.sub(5, 3));
console.log("Multiplication: 5 * 3 =", math.mult(5, 3));
console.log("Division: 5 / 3 =", math.div(5, 3));
