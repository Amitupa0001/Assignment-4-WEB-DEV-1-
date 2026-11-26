// Prompt Quizzer - A Quiz Game
// Run by pasting this entire file into the browser console and pressing Enter.

// Quiz questions array: each item is an object with a question and an answer
const quizQuestions = [
  { question: "What is the capital of France?", answer: "Paris" },
  { question: "Which planet is known as the Red Planet?", answer: "Mars" },
  { question: "What is 5 + 7?", answer: "12" },
  { question: "What is the capital of India?", answer: "New Delhi" },
  { question: "Which language is used for web development?", answer: "JavaScript" },
  { question: "What does CSS stand for?", answer: "Cascading Style Sheets" }
];

// Function to run the quiz
function runQuiz() {
  let score = 0; // Initialize score

  // Loop through every question using its index
  for (let i = 0; i < quizQuestions.length; i++) {
    // Take user input
    const userAnswer = prompt(`Q${i + 1}. ${quizQuestions[i].question}`);

    // Normalize the correct answer
    const correctAnswer = quizQuestions[i].answer.toLowerCase().trim();

    // Check answer (case-insensitive and trimmed).
    // userAnswer is null if the user presses Cancel, so check it first.
    if (userAnswer !== null && userAnswer.toLowerCase().trim() === correctAnswer) {
      alert("Correct!");
      score++;
    } else {
      alert(`Wrong! The correct answer is: ${quizQuestions[i].answer}`);
    }
  }

  // Show final score
  alert(`Quiz Over! Your final score is ${score} out of ${quizQuestions.length}`);
}

// Start the quiz
runQuiz();
