function greet(name) {
    return `Hello, ${name}!`;
}

function isEven(number) {
    return number % 2 === 0;
}

function square(number) {
    return number * number;
}

function factorial(number) {
    if (number < 0) throw new Error("Invalid number");
    if (number === 0) return 1;
    return number * factorial(number - 1);
}

function getMax(a, b) {
    return Math.max(a, b);
}

module.exports = { greet, isEven, square, factorial, getMax };
