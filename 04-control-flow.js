// Exercise 4: Control Flow (if/else if/else, switch, ternary)

// TODO 1: Grade calculator using if / else if / else.
// Given a score, print a letter grade:
//   score >= 90 -> "A", >= 80 -> "B", >= 70 -> "C", >= 60 -> "D", else -> "F"
function getGrade(score) {
  // write your if / else if / else chain here
  if(score>=90){
    return "A";
  }else if(score>=80){
    return "B";
  }else if(score>= 70){
    return "C";
  }else if(score>=60){
    return "D";
  }else{
    return "F";
  }
}

console.log(getGrade(95)); // expect "A"
console.log(getGrade(82)); // expect "B"
console.log(getGrade(55)); // expect "F"

// TODO 2: Day-of-week name using switch.
// Given a number 1-7 (1 = Monday), return the day's name using a switch statement.
// Return "Invalid day" for anything else (use `default`).
function getDayName(dayNumber) {
  // write your switch statement here
  switch(dayNumber){
    case 1:
      return "Monday";
      break;
    case 2:
      return "Tuesday";
      break;
    case 3:
      return "Wednesday";
      break;
    case 4:
      return "Thursday";
      break;
    case 5:
      return "Friday";
      break;
    case 6:
      return "Saturday";
      break;
    case 7:
      return "Sunday";
      break;
    default:
      return "Invalid day";
  }
}

console.log(getDayName(1)); // expect "Monday"
console.log(getDayName(7)); // expect "Sunday"
console.log(getDayName(9)); // expect "Invalid day"

// TODO 3: Ternary operator.
// Write a one-line ternary that logs "Even" or "Odd" for the number 7.
const number = 7;
console.log(number % 2 === 0 ? "even" : "odd");

// TODO 4 (challenge): Rewrite getGrade() above using nested ternaries instead of
// if/else. Call it getGradeTernary and test it with the same 3 scores.
function getGradeTernary(score){
  console.log(score>=90 ? "A": score>=80 ? "B": score>=70 ? "C": score>=60 ? "D": "F");
}
getGradeTernary(95);
getGradeTernary(82);
getGradeTernary(55);