// Exercise 1: Variables (var / let / const)
// Recap: const = value stays fixed (default choice), let = value will change later,
// var = don't use.

// TODO 1: Declare a constant named `studentName` and set it to your own name.
const studentName = 'Khemin';

// TODO 2: Declare a variable (that can change later) named `score`, starting at 0.

let score = 0;
// TODO 3: "Increase" score by 10 using the variable you made above (score = score + 10).

score += 10;
// TODO 4: Try to reassign `studentName` to a different value AFTER it's declared.
// Uncomment the line below, run the file, and read the error message carefully.
// studentName = "Someone Else";

studentName = 'someone else';
// TODO 5: In a comment, write ONE sentence explaining why the line above fails.
// Your answer: we can't reassign const.//


console.log("studentName:", typeof studentName !== "undefined" ? studentName : "not set");
console.log("score:", typeof score !== "undefined" ? score : "not set");
