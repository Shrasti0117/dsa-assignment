// Q1) Write a Recursion program to find the factorial of 5?

function factorial(n) {
    if (n === 0 || n === 1) {
        return 1;
    }
    return n * factorial(n - 1);
}
let result = factorial(5);
console.log("Factorial of 5 is:", result);

// Q2) Write a Recursion program to find the value of 5 to the power 4?

function power(a, b) {
    if (b === 0) {
        return 1;
    }
    return a * power(a, b - 1);
}
console.log("5^4 =", power(5, 4));

// Q3) Write a Recursion program to find the HCF of 24 & 36?
function hcf(a, b) {
    if (b === 0) {
        return a;
    }
    return hcf(b, a % b); 
}

console.log("HCF of 24 and 36 is:", hcf(24, 36));

