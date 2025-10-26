let playAgain;
do {
const quizQuestions = [
  {
    prompt: "1. What data type is used to store text in javascript?",
    answer: "String"
  },
  {
    prompt: "2.What keyboard is used to declare a variable that can change in Javascript",
    answer: "let"
  },
  {
    prompt: "3. Which comment is used to write comment in Javascript",
    answer: "//"
  },
  {
    prompt: "4. Javascript is a case-sensitive.(true/false)",
    answer: "True"
  },
  {
    prompt: "5. What method is used to convert a string to lower case ",
    answer: "toLowerCase"
  }
];

let score = 0;
const totalQuestions = quizQuestions.length;

for (let i = 0; i < quizQuestions.length; i++) {
  let userAnswer = prompt(quizQuestions[i].prompt);
   console.log("you answered:" + userAnswer );
  if (
    userAnswer.toLowerCase() === quizQuestions[i].answer.toLowerCase()
  ) {
    
    score ++; 
    console.log("Correct!!");
  } else {
    console.log(
      "Wrong! The correct answer is: " + quizQuestions[i].answer
    );
  }
}

console.log("Quiz Finished!");
console.log("Your total score is: " + score + " out of " + totalQuestions);
playAgain = prompt ("Are u interested to replay? (yes/no");
} while( playAgain === "yes");

