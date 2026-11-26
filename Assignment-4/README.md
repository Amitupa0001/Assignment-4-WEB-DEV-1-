# Prompt Quizzer – A Quiz Game

Web Dev I – Lab Assignment 4

A simple JavaScript quiz game that runs entirely in the browser console. It asks questions with `prompt()`, gives feedback with `alert()`, and shows the final score at the end. No HTML or DOM manipulation is used.

## Features

- Questions and answers stored in a `quizQuestions` array of objects
- `runQuiz()` function contains all the quiz logic
- `for` loop goes through each question
- Answers compared using `toLowerCase()` and `trim()` (case and extra spaces are ignored)
- Immediate feedback after every answer (correct, or the right answer is shown)
- Score tracked in a `score` variable and displayed out of the total questions
- Handles the Cancel button (counts as a wrong answer)
- 6 questions (minimum required is 5)

## How to Run

1. Open any browser (Chrome, Edge, Firefox).
2. Press `F12` (or `Ctrl + Shift + J`) to open Developer Tools and go to the **Console** tab.
3. Copy the entire contents of `quiz.js`, paste it into the console, and press **Enter**.
4. Answer each prompt and read the feedback alert.
5. The final score is shown at the end.

> Note: If the browser blocks pasting, type `allow pasting` in the console and press Enter first.

## Files

| File | Description |
|------|-------------|
| `quiz.js` | Quiz game source code |
| `README.md` | Project documentation |

## Possible Improvements

- Add more questions
- Multiple-choice options
- Timer for each question
- Hints for wrong answers
- Save high scores with local storage
- Restart option

## Author

Your Name – Roll No. / Section
