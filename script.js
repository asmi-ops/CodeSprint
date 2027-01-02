
/* =========================================
   1. DOM ELEMENTS
========================================= */

// Main screens and navigation
const startButton = document.querySelector("#start-btn");
const welcomeScreen = document.querySelector(".welcome-content");
const quizScreen = document.querySelector(".quiz-screen");
const resultScreen = document.querySelector(".results-screen");
const reviewScreen = document.querySelector(".review-screen");

// Timer and high scores
const topTimer = document.querySelector(".quiz-header .timer");
const highScoreButton = document.querySelector("#high-scores");

// Quiz elements
const questionElement = document.querySelector("#question");
const codeSnippet = document.querySelector("#code-snippet");
const option1 = document.querySelector("#a");
const option2 = document.querySelector("#b");
const option3 = document.querySelector("#c");
const option4 = document.querySelector("#d");
const questionNumber = document.querySelector("#question-number");
const progressBar = document.querySelector("#progress-bar");
const finalScore = document.querySelector("#final-score");
const submitButton = document.querySelector(".submit-btn");
const answerOptions = document.querySelectorAll('input[name="answer"]');

// Review elements
const reviewQuestions = document.querySelector("#review-questions");
const reviewButton = document.querySelector("#review-btn");
const reviewBackButton = document.querySelector("#review-back-btn");
const playAgainButton = document.querySelector("#play-again-btn");


/* =========================================
   2. QUESTION BANK
========================================= */

// Array of questions (temporary)
const questionBanks = {
    C: cQuestions,
    Java: javaQuestions,
    Python: pythonQuestions,
    JavaScript: javascriptQuestions,
    HTML: htmlQuestions,
    CSS: cssQuestions,
    "C++": cppQuestions,
    MATLAB: matlabQuestions
};

let selectedLanguage = null;
let questions = cQuestions.Easy;

/* =========================================
   3. GAME VARIABLES
========================================= */

let currentQuestionIndex = 0;
let currentQuestion = questions[currentQuestionIndex];
let answered = false;

let timeLeft = 20;
let timerInterval;
let nextTimeout;

let count = 0;
let highscore = 0;

let wronganswers = [];

// Difficulty timer durations
const difficultyTimes = {
    Easy: 20,
    Intermediate: 15,
    Hard: 10
};


/* =========================================
   4. QUIZ FUNCTIONS
========================================= */

// Display question
function displayQuestion() {
    answered = false;
    timeLeft = difficultyTimes[selectedDifficulty];
    startTimer();

    // Resetting previous questions
    answerOptions.forEach(option => {
        option.disabled = false;
        option.checked = false;
        option.parentElement.classList.remove("correct", "incorrect");
    });

    // Loading new question
    currentQuestion = questions[currentQuestionIndex];

    // Update question number
    questionNumber.textContent = "Question " + (currentQuestionIndex + 1);

    // Update progress bar
    progressBar.style.width = (currentQuestionIndex / questions.length) * 100 + "%";

    // Clear previous feedback and explanation
    document.querySelector("#feedback").textContent = "";
    document.querySelector("#explanation").textContent = "";

    questionElement.textContent = currentQuestion.question;
    codeSnippet.textContent = currentQuestion.code;

    // Display options
    option1.textContent = "A. " + currentQuestion.options.a;
    option2.textContent = "B. " + currentQuestion.options.b;
    option3.textContent = "C. " + currentQuestion.options.c;
    option4.textContent = "D. " + currentQuestion.options.d;
}


// Display timer
function updateTimerDisplay() {
    topTimer.textContent = "Time: 00:" + String(timeLeft).padStart(2, "0");
}


function startTimer() {
    clearInterval(timerInterval);

    updateTimerDisplay();

    timerInterval = setInterval(function() {
        timeLeft--;

        updateTimerDisplay();
        console.log("Time left:", timeLeft);

        if (timeLeft <= 0) {
            clearInterval(timerInterval);

            if (!answered) {
                answered = true;

                wronganswers.push(currentQuestion);

                // Disable answer options
                answerOptions.forEach(option => {
                    option.disabled = true;
                });

                // Highlight correct answer
                const correctOption = Array.from(answerOptions).find(
                    option => option.value.toLowerCase() === currentQuestion.correctAnswer
                );

                correctOption.parentElement.classList.add("correct");

                // Display timeout feedback
                document.querySelector("#feedback").textContent = "Time's up!";

                document.querySelector("#explanation").textContent =
                    "Correct answer: " +
                    currentQuestion.correctAnswer.toUpperCase() +
                    ". " +
                    currentQuestion.options[currentQuestion.correctAnswer] +
                    ". " +
                    currentQuestion.explanation;

                // Automatically move to next question
                nextTimeout = setTimeout(function() {
                    currentQuestionIndex++;

                    if (currentQuestionIndex < questions.length) {
                        displayQuestion();
                    } else {
                        showResults();
                    }
                }, 3000);
            }
        }
    }, 1000);
}


// Display results
function showResults() {
    console.log("Quiz completed!");
    console.log(count);

    let savedScore = localStorage.getItem("highscore");

    if (savedScore === null || count > Number(savedScore)) {
        localStorage.setItem("highscore", count);
    }

    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");
    highScoreButton.classList.remove("hidden");

    finalScore.textContent = "Your Score: " + count + "/" + questions.length;
}


/* =========================================
   5. QUIZ EVENT LISTENERS
========================================= */

// Start quiz
startButton.addEventListener("click", function() {

        if (!selectedLanguage || !questionBanks[selectedLanguage]) {
        alert("Please select a language first!");
        return;
    }

    welcomeScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");
    topTimer.classList.remove("hidden");
    highScoreButton.classList.add("hidden");

    questions = questionBanks[selectedLanguage][selectedDifficulty];
    // Reset quiz progress
    currentQuestionIndex = 0;
    count = 0;
    wronganswers = [];

    displayQuestion();
});


// Submit answer
submitButton.addEventListener("click", function() {
    if (answered) {
        return;
    }

    const selectedAnswer = Array.from(answerOptions).find(
        option => option.checked
    );

    const feedbackElement = document.querySelector("#feedback");

    if (!selectedAnswer) {
        feedbackElement.textContent = "Please select an answer first!";
    }
    else {
        answered = true;

        clearInterval(timerInterval);

        answerOptions.forEach(option => {
            option.disabled = true;
        });

        progressBar.style.width =
            ((currentQuestionIndex + 1) / questions.length) * 100 + "%";

        const correctOption = Array.from(answerOptions).find(
            option => option.value.toLowerCase() === currentQuestion.correctAnswer
        );

        correctOption.parentElement.classList.add("correct");

        if (selectedAnswer.value.toLowerCase() === currentQuestion.correctAnswer) {
            feedbackElement.textContent = "Success 😀 Answer is correct!";
            count++;
        }
        else {
            feedbackElement.textContent = "Fail 😞 Answer is wrong!";
            selectedAnswer.parentElement.classList.add("incorrect");
            wronganswers.push(currentQuestion);
        }

        const explanationElement = document.querySelector("#explanation");
        explanationElement.textContent = currentQuestion.explanation;

        nextTimeout = setTimeout(function() {
            currentQuestionIndex++;

            if (currentQuestionIndex < questions.length) {
                displayQuestion();
            }
            else {
                showResults();
            }
        }, 3000);
    }
});


/* =========================================
   6. RESULTS AND REVIEW
========================================= */

// View high scores
highScoreButton.addEventListener("click", function() {
    let savedScore = localStorage.getItem("highscore");

    if (savedScore === null) {
        alert("No high scores yet! Complete a quiz first.");
    }
    else {
        alert("Your High Score: " + savedScore + "/" + questions.length);
    }
});


// Review answers
reviewButton.addEventListener("click", function() {
    resultScreen.classList.add("hidden");
    reviewScreen.classList.remove("hidden");
    highScoreButton.classList.add("hidden");

    reviewQuestions.innerHTML = "";

    if (wronganswers.length === 0) {
        reviewQuestions.textContent = "Great job! You answered every question correctly. 🎉";
    }
    else {
        wronganswers.forEach(function(question, index) {
            const reviewCard = document.createElement("div");
            reviewCard.classList.add("review-card");

            const questionHeading = document.createElement("h3");
            questionHeading.textContent = (index + 1) + ". " + question.question;

            const code = document.createElement("pre");
            code.textContent = question.code;

            const correctAnswer = document.createElement("p");
            correctAnswer.textContent =
                "Correct Answer: " +
                question.correctAnswer.toUpperCase() +
                ". " +
                question.options[question.correctAnswer];

            const explanation = document.createElement("p");
            explanation.textContent = "Explanation: " + question.explanation;

            reviewCard.appendChild(questionHeading);
            reviewCard.appendChild(code);
            reviewCard.appendChild(correctAnswer);
            reviewCard.appendChild(explanation);

            reviewQuestions.appendChild(reviewCard);
        });
    }
});


// Back from review
reviewBackButton.addEventListener("click", function() {
    reviewScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");
    highScoreButton.classList.remove("hidden");
});


// Play again
playAgainButton.addEventListener("click", function() {
    currentQuestionIndex = 0;
    count = 0;
    wronganswers = [];

    resultScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");

    displayQuestion();
});


/* =========================================
   7. DIFFICULTY TOGGLE
========================================= */

// Difficulty toggle (tap or drag)
const difficultyButtons = document.querySelectorAll(".difficulty-btn");
const difficultyTrack = document.querySelector(".difficulty-options");
const slider = document.querySelector(".toggle-slider");

let selectedDifficulty = "Easy";
let currentIndex = 0;
let startIndex = 0;
let startX = null;
let dragging = false;


// Colour the text of one button and remember the choice
function highlight(index) {
    currentIndex = index;

    difficultyButtons.forEach(function(button, i) {
        button.classList.toggle("selected", i === index);
    });

    selectedDifficulty = difficultyButtons[index].dataset.difficulty;
}


// Highlight a button and move the slider under it
function selectDifficulty(index) {
    highlight(index);
    slider.style.transform = "translateX(" + (index * 100) + "%)";
}


difficultyButtons.forEach(function(button, index) {
    button.addEventListener("click", function() {
        selectDifficulty(index);
    });
});


difficultyTrack.addEventListener("pointerdown", function(event) {
    startX = event.clientX;
    startIndex = currentIndex;
});


difficultyTrack.addEventListener("pointermove", function(event) {
    if (startX === null || event.buttons === 0) return;

    // Ignore tiny movements so a tap still counts as a tap
    if (!dragging && Math.abs(event.clientX - startX) < 6) return;

    if (!dragging) {
        dragging = true;
        difficultyTrack.setPointerCapture(event.pointerId);
        slider.style.transition = "none"; // follow the finger instantly
    }

    const width = slider.offsetWidth;
    const left = difficultyTrack.getBoundingClientRect().left + 5;

    let position = event.clientX - left - width / 2;
    position = Math.max(0, Math.min(position, width * 2));

    slider.style.transform = "translateX(" + position + "px)";
    highlight(Math.round(position / width));
});


function endDrag(index) {
    if (dragging) {
        slider.style.transition = "";
        selectDifficulty(index);
    }

    dragging = false;
    startX = null;
}


difficultyTrack.addEventListener("pointerup", function() {
    endDrag(currentIndex); // snap to the nearest button
});


difficultyTrack.addEventListener("pointercancel", function() {
    endDrag(startIndex); // the phone took over, so go back
});

const languageCards = document.querySelectorAll(".language-card");
const difficultySection = document.querySelector(".difficulty-section");
const difficultyHeading = difficultySection.querySelector("h3");

languageCards.forEach(function(card) {
    card.addEventListener("click", function() {

        const language = card.dataset.language;

        // Check whether this language has questions
        if (!questionBanks[language]) {
            alert(language + " questions are coming soon!");
            return;
        }

        // Remove selection from all cards
        languageCards.forEach(function(c) {
            c.classList.remove("selected");
        });

        // Select clicked card
        card.classList.add("selected");

        // Store selected language
        selectedLanguage = language;

        // Show difficulty section
        difficultySection.classList.remove("hidden");

        // Update heading
        difficultyHeading.textContent =
            language + " selected. How fast?";
    });
});