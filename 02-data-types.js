// Exercise 2: Data Types
// Use the `typeof` operator to check a value's type, e.g. typeof "hi" -> "string"

// TODO 1: Declare 5 constants, one for each of these types, with any value you like:
//   a string, a number, a boolean, an array, and an object
const myString = 'Haloo';
const myNumber = 67;
const myBoolean = false;
const myArray = ( 39, 60, 30);
const myObject = {a:10, b:3}


// TODO 2: Log the `typeof` each one below (should print string/number/boolean/object/object)
// Note: arrays and objects both print "object" with typeof — that's expected in JS!
console.log("myString:", typeof myString );
console.log("myNumber:", typeof myNumber );
console.log("myBoolean:",  typeof myBoolean );
console.log("myArray:",  typeof myArray );
console.log("myObject:",  typeof myObject );

// TODO 3: `null` and `undefined` are special. Declare one variable of each and log their
// typeof. (Fun fact: typeof null is "object" — this is a famous JS quirk!)
let nopapi = null;
let papi;

console.log(typeof nopapi);
console.log(typeof papi);

// TODO 4: Type conversion. Convert the string "42" into a real number two different ways:
//   - using Number("42")
//   - using the unary plus trick: +"42"
// Log both results and their typeof to prove they're now numbers.
let labubu = "42";
labubu = Number("42");
let newNum =+labubu;
console.log(labubu, typeof labubu);
console.log(newNum, typeof newNum);