const startButton = document.querySelector("#start-btn");
const welcomeScreen = document.querySelector(".welcome-content");
const quizScreen = document.querySelector(".quiz-screen");
const topTimer = document.querySelector(".top-bar .timer");

const highScoreButton = document.querySelector("#high-scores");
startButton.addEventListener("click", function() {
    welcomeScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");
    topTimer.classList.add("hidden");
    highScoreButton.classList.add("hidden");
});

// Array of questions (temporary)
const questions = [
    {
        question:"What is output of this code?",
        code:`let x = 5; 
console.log(x++);`,
        options:{
            a:5,
            b:6,
            c:7,
            d:"error"
        },
        correctAnswer: "a",
        explanation:"x++ returns the current value first, then increments x by 1."
    },
    {
        question:"What is output of this code?",
        code:`int x = 5; 
int *ptr = &x; 
*ptr = 20; 
printf("%d", x);`,
        options:{
            a: 5,
            b: 10,
            c: 20,
            d: "Error"
        },
        correctAnswer:"c",
        explanation:"ptr stores the address of x. Using *ptr = 20 changes the value stored at that address, which means the original variable x becomes 20 too."
    }
];

const questionElement = document.querySelector("#question");
const codeSnippet = document.querySelector("#code-snippet");
const option1 = document.querySelector("#a");
const option2 = document.querySelector("#b");
const option3 = document.querySelector("#c");
const option4 = document.querySelector("#d");
const questionNumber = document.querySelector("#question-number");
const progressBar = document.querySelector("#progress-bar");
const resultScreen = document.querySelector(".results-screen");
const finalScore = document.querySelector("#final-score");

let currentQuestionIndex = 0;
let currentQuestion = questions[currentQuestionIndex];

const submitButton = document.querySelector(".submit-btn");
const answerOptions = document.querySelectorAll('input[name="answer"]');

// Display question
function displayQuestion(){
    answered = false;
    // Resetting previous questions
    answerOptions.forEach(option => {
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
displayQuestion();

let count = 0;
let highscore = 0;

submitButton.addEventListener("click",function(){
    if(answered){
        return;
    }
    const selectedAnswer = Array.from(answerOptions).find(option => option.checked); //gives selected radio input
    const feedbackElement = document.querySelector("#feedback");

    if(!selectedAnswer) {
        console.log("Please select an answer!");
    }
    else {
        answered = true;
        progressBar.style.width = ((currentQuestionIndex + 1) / questions.length) * 100 + "%";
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

        setTimeout(function() {
            currentQuestionIndex++;
            if (currentQuestionIndex < questions.length) {
                displayQuestion();
            }
            else {
                console.log("Quiz completed!");
                console.log(count);

                let savedScore = Number(localStorage.getItem("highscore"));
                if (count > savedScore) {
                    localStorage.setItem("highscore", count);
                }

                quizScreen.classList.add("hidden");
                resultScreen.classList.remove("hidden");
                highScoreButton.classList.remove("hidden");
                finalScore.textContent = "Your Score: "+ count +"/"+ questions.length;

            }
        }, 3000);
    }
}); 

//To let users review wrong answers at the end
let wronganswers = [];

highScoreButton.addEventListener("click", function() {
    let savedScore = localStorage.getItem("highscore");

    if (savedScore === null) {
        alert("No high scores yet! Complete a quiz first.");
    }
    else {
        alert("Your High Score: " + savedScore + "/" + questions.length);
    }
});

const reviewScreen = document.querySelector(".review-screen");
const reviewQuestions = document.querySelector("#review-questions");
const reviewButton = document.querySelector("#review-btn");
const reviewBackButton = document.querySelector("#review-back-btn");

reviewButton.addEventListener("click", function() {
    resultScreen.classList.add("hidden");
    reviewScreen.classList.remove("hidden");
    highScoreButton.classList.add("hidden");

    reviewQuestions.innerHTML = "";

    wronganswers.forEach(function(question, index) {
    const reviewCard = document.createElement("div");
    reviewCard.classList.add("review-card");
    
    if (wronganswers.length === 0) {
    reviewQuestions.textContent = "Great job! You answered every question correctly. 🎉";
    }
    else {
    const questionHeading = document.createElement("h3");
    questionHeading.textContent = (index + 1) + ". " + question.question;

    const code = document.createElement("pre");
    code.textContent = question.code;

    const correctAnswer = document.createElement("p");
    correctAnswer.textContent = "Correct Answer: " + question.correctAnswer.toUpperCase() + ". " + question.options[question.correctAnswer];

    const explanation = document.createElement("p");
    explanation.textContent = "Explanation: " + question.explanation;

    reviewCard.appendChild(questionHeading);
    reviewCard.appendChild(code);
    reviewCard.appendChild(correctAnswer);
    reviewCard.appendChild(explanation);

    reviewQuestions.appendChild(reviewCard);
    }
});
});

reviewBackButton.addEventListener("click", function() {
    reviewScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");
    highScoreButton.classList.remove("hidden");
});

