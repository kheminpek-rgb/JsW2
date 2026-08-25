// Exercise 5: Loops (while, for, for...of, for...in)

// TODO 1: `for` loop — print numbers 1 through 10.

for(let i = 0; i<=10; i++){
    console.log(i);
}
// TODO 2: `while` loop — countdown from 5 to 1, then log "Liftoff!".
let i = 5;
while(i>=1){
    console.log(i);
    i--;
}
console.log("LiftOff!!!!!!");


// TODO 3: `for` loop — print only the EVEN numbers between 1 and 20.

for(let i = 1; i<=20; i++){
    if(i%2==0){
        console.log(i);
    }
}
// TODO 4: `for...of` — given the array below, log each fruit on its own line.
const fruits = ["apple", "banana", "mango", "kiwi"];
// your for...of loop here
for(const fruit of fruits){
    console.log(fruit);
}

// TODO 5: `for...in` — given the object below, log each key and its value,
// e.g. "name: Alex"
const student = { name: "Alex", age: 21, course: "JavaScript" };
// your for...in loop here
for(const key in student){
    console.log("Key:", key);
    console.log("Value:", student[key]);
}

// TODO 6 (challenge): Use a `for` loop to sum all numbers from 1 to 100 and log the total.
// Expected result: 5050
let total = 0;
for(let i = 1; i<=100; i++){
    total+=i;
}
console.log(total);