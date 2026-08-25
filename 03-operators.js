// Exercise 3: Operators
// Types covered: Arithmetic (+ - * / % **), Assignment (= += -= *= /= **=),
// Comparison (== === != !== > < <= >=), Logical (&& || ! ??)

// --- Arithmetic ---
// TODO 1: Declare `a = 10` and `b = 3`. Log the result of +, -, *, /, %, and ** between them.
let a = 10;
let b = 3;
console.log(a+b);
console.log(a-b);
console.log(a*b);
console.log(a/b);
console.log(a%b);
console.log(a**b);

// --- Assignment ---
// TODO 2: Declare `let total = 5;` then use += to add 10, then *= to double it.
// Log `total` after each step.

let total = 5;
total+=10;
console.log(total);
total*=2;
console.log(total);
// --- Comparison: == vs === ---
// TODO 3: Compare the number 5 and the string "5" using == and using ===.
// Log both results and, in a comment, explain the difference in your own words.
console.log(5 == "5");   // ?
console.log(5 === "5");  // ?
// Your explanation: == compare value only however === compare value and type of the variable;


// --- Logical operators ---
// TODO 4: Declare `let age = 20;` Write an expression using && that checks
// "age is at least 18 AND age is less than 65". Log the boolean result.
let age = 20;
if(age>=18 &&age<65){
    console.log(true);
}else{
    console.log(false);
}

// TODO 5: Nullish coalescing (??). Declare `let username;` (leave it undefined).
// Use ?? to provide a default value "Guest" and log the result.
// Hint: const displayName = username ?? "Guest";
let username;
const displayName = username ?? "Guest";
console.log(displayName);