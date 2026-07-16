const questions = [
  {
    question: "What is the capital of India?",
    answers: [
      { text: "Mumbai", correct: false },
      { text: "New Delhi", correct: true },
      { text: "Kolkata", correct: false },
      { text: "Chennai", correct: false }
    ]
  },
  {
    question: "How many days are there in a week?",
    answers: [
      { text: "5", correct: false },
      { text: "6", correct: false },
      { text: "7", correct: true },
      { text: "8", correct: false }
    ]
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: [
      { text: "Earth", correct: false },
      { text: "Mars", correct: true },
      { text: "Venus", correct: false },
      { text: "Jupiter", correct: false }
    ]
  },
  {
    question: "Which animal is called the King of the Jungle?",
    answers: [
      { text: "Tiger", correct: false },
      { text: "Lion", correct: true },
      { text: "Elephant", correct: false },
      { text: "Bear", correct: false }
    ]
  },
  {
    question: "How many colors are there in a rainbow?",
    answers: [
      { text: "5", correct: false },
      { text: "6", correct: false },
      { text: "7", correct: true },
      { text: "8", correct: false }
    ]
  },
  {
    question: "Which is the largest ocean in the world?",
    answers: [
      { text: "Atlantic Ocean", correct: false },
      { text: "Pacific Ocean", correct: true },
      { text: "Indian Ocean", correct: false },
      { text: "Arctic Ocean", correct: false }
    ]
  },
  {
    question: "How many months are there in a year?",
    answers: [
      { text: "10", correct: false },
      { text: "11", correct: false },
      { text: "12", correct: true },
      { text: "13", correct: false }
    ]
  },
  {
    question: "Which is the national bird of India?",
    answers: [
      { text: "Parrot", correct: false },
      { text: "Peacock", correct: true },
      { text: "Crow", correct: false },
      { text: "Pigeon", correct: false }
    ]
  },
  {
    question: "Which festival is known as the Festival of Lights?",
    answers: [
      { text: "Holi", correct: false },
      { text: "Diwali", correct: true },
      { text: "Eid", correct: false },
      { text: "Christmas", correct: false }
    ]
  },
  {
    question: "Which is the smallest planet in our Solar System?",
    answers: [
      { text: "Mercury", correct: true },
      { text: "Earth", correct: false },
      { text: "Mars", correct: false },
      { text: "Saturn", correct: false }
    ]
  },
  {
    question: "Which gas do plants absorb from the air?",
    answers: [
      { text: "Oxygen", correct: false },
      { text: "Carbon Dioxide", correct: true },
      { text: "Nitrogen", correct: false },
      { text: "Hydrogen", correct: false }
    ]
  },
  {
    question: "What is the largest mammal in the world?",
    answers: [
      { text: "Elephant", correct: false },
      { text: "Blue Whale", correct: true },
      { text: "Giraffe", correct: false },
      { text: "Shark", correct: false }
    ]
  },
  {
    question: "Which is the fastest land animal?",
    answers: [
      { text: "Lion", correct: false },
      { text: "Cheetah", correct: true },
      { text: "Tiger", correct: false },
      { text: "Horse", correct: false }
    ]
  },
  {
    question: "How many hours are there in one day?",
    answers: [
      { text: "12", correct: false },
      { text: "18", correct: false },
      { text: "24", correct: true },
      { text: "36", correct: false }
    ]
  },
  {
    question: "Which is the national animal of India?",
    answers: [
      { text: "Lion", correct: false },
      { text: "Tiger", correct: true },
      { text: "Elephant", correct: false },
      { text: "Leopard", correct: false }
    ]
  }
];
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;
let showStartButton = false;

function startQuiz() {

    currentQuestionIndex = 0;
    score = 0;

    nextButton.innerHTML = "Next";

    showQuestion();

}

function showQuestion() {

    resetState();

    let currentQuestion = questions[currentQuestionIndex];

    questionElement.innerHTML =
        (currentQuestionIndex + 1) + ". " + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {

        const button = document.createElement("button");

        button.innerHTML = answer.text;

        button.classList.add("btn");

        answerButtons.appendChild(button);

        if (answer.correct) {

            button.dataset.correct = answer.correct;

        }

        button.addEventListener("click", selectAnswer);

    });

}

function resetState() {

    nextButton.style.display = "none";

    answerButtons.innerHTML = "";

}

function selectAnswer(e) {

    const selectedBtn = e.target;

    const isCorrect = selectedBtn.dataset.correct === "true";

    if (isCorrect) {

        selectedBtn.classList.add("correct");

        score++;

    } else {

        selectedBtn.classList.add("wrong");

    }

    Array.from(answerButtons.children).forEach(button => {

        if (button.dataset.correct === "true") {

            button.classList.add("correct");

        }

        button.disabled = true;

    });

    nextButton.style.display = "block";

}

function showScore() {

    resetState();

    questionElement.innerHTML =
        "🎉 Your Score is " + score + " Out of " + questions.length;

    nextButton.innerHTML = "Play Again";

    nextButton.style.display = "block";

    showStartButton = true;

}

function handleNextButton() {

    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {

        showQuestion();

    } else {

        showScore();

    }

}

nextButton.addEventListener("click", () => {

    if (currentQuestionIndex < questions.length) {

        handleNextButton();

    } else {

        if (showStartButton) {

            questionElement.innerHTML =
                "Click Start Quiz to Play Again";

            nextButton.innerHTML = "Start Quiz";

            showStartButton = false;

        } else {

            startQuiz();

        }

    }

});

startQuiz();