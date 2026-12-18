
// grade.js - grade for a score from 0 to 100

const score = 87;
let grade;

// Check the score and assign a grade
if (score >= 91) {
  grade = "A";
} else if (score >= 81) {
  grade = "B";
} else if (score >= 71) {
  grade = "C";
} else if (score >= 61) {
  grade = "D";
} else if (score >= 51) {
  grade = "E";
} else {
  grade = "F";
}

// Check if the student passed
const result = score >= 51 ? "passed" : "not passed";

// Print a message based on the grade
let message;

switch (grade) {
  case "A":
    message = "Excellent work!";
    break;
  case "B":
    message = "Very good work!";
    break;
  case "C":
    message = "Good work!";
    break;
  case "D":
    message = "Keep practicing!";
    break;
  case "E":
    message = "You passed!";
    break;
  default:
    message = "You did not pass.";
    break;
}

// Print results
console.log("Score:", score);
console.log("Grade:", grade);
console.log("Result:", result);
console.log("Message:", message);
