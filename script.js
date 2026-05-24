const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");

// Quiz questions
const quizQuestions = [
  {
    question: "Столица России?",
    answers: [
      { text: "Париж", correct: false },
      { text: "Санкт-Петербург", correct: false },
      { text: "Москва", correct: true },
      { text: "Сочи", correct: false },
    ],
  },
  {
    question: "Самое большое озеро Росии?",
    answers: [
      { text: "Волга", correct: false },
      { text: "Байкал", correct: true },
      { text: "Ладожское", correct: false },
      { text: "Онежское", correct: false },
    ],
  },
  {
    question: "В каком году отменили крепостное право?",
    answers: [
      { text: "1961", correct: false },
      { text: "1862", correct: false },
      { text: "2000", correct: false },
      { text: "1861", correct: true },
    ],
  },
  {
    question: "Кто написал Войну и мир?",
    answers: [
      { text: "Пушкин", correct: false },
      { text: "А.Толстой", correct: false },
      { text: "Л.Толстой", correct: true },
      { text: "Лермантов", correct: false },
    ],
  },
  {
    question: "Как звали главную героиню, которая притворялась воином ?",
    answers: [
      { text: "Золушка", correct: false },
      { text: "Ариэль", correct: false },
      { text: "Мулан", correct: true },
      { text: "Пакахонтес", correct: false },
    ],
  },
];


let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

startButton.addEventListener("click", startQuiz)

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    scoreSpan.textContent = 0;

    startScreen.classList.remove("active");
    quizScreen.classList.add("active");

    showQuestion()
}

function showQuestion() {
    answersDisabled = false;

    const currentQuestion = quizQuestions[currentQuestionIndex];

    currentQuestionSpan.textContent = currentQuestionIndex + 1;

    const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
    progressBar.style.width = progressPercent + "%";

    questionText.textContent = currentQuestion.question

    answersContainer.innerHTML = "";

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button")
        button.textContent = answer.text
        button.classList.add("answer-btn")

        button.dataset.correct = answer.correct

        button.addEventListener("click", selectAnswer);

        answersContainer.appendChild(button);
    });
}

function selectAnswer(event) {
    if(answersDisabled) return;
    
    answersDisabled = true;

    const selectedButton = event.target;
    const isCorrect = selectedButton.dataset.correct === "true";

    Array.from(answersContainer.children).forEach(button => {
        if(button.dataset.correct === "true") {
            button.classList.add("correct");
        } else if (button === selectedButton) {
            button.classList.add("incorrect");
        }
    });

    if(isCorrect) {
        score++;
        scoreSpan.textContent = score;
    }

    setTimeout(() => {
        currentQuestionIndex++;

        if(currentQuestionIndex < quizQuestions.length) {
            showQuestion()
        } else {
            showResults()
        }
    },1000);
}  

function showResults() {
    quizScreen.classList.remove("active");
    resultScreen.classList.add("active");

    finalScoreSpan.textContent = score;

    const percentage = (score/quizQuestions.length) * 100;

    if(percentage === 100) {
        resultMessage.textContent = "Восхитительно! Вы гений!";
    } else if (percentage >= 80) {
        resultMessage.textContent = "Хорошая работа! Ты молодец!"
    } else if (percentage >= 60) {
        resultMessage.textContent = "Круто! Продолжай работать!"
    } else if (percentage >= 40) {
        resultMessage.textContent = "Неплохо! Попробуй еще раз!"
    } else {
        resultMessage.textContent = "Иди учись! Все получится!)"
    }
}

function restartQuiz() {
    resultScreen.classList.remove("active");

    startQuiz();
}

restartButton.addEventListener("click", restartQuiz);
