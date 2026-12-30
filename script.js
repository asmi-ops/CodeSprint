const startButton = document.querySelector("#start-btn");
const welcomeScreen = document.querySelector(".welcome-content");
const quizScreen = document.querySelector(".quiz-screen");
const topTimer = document.querySelector(".top-bar .timer");

startButton.addEventListener("click", function() {
    welcomeScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");
    topTimer.classList.add("hidden");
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

let currentQuestionIndex = 0;
let currentQuestion = questions[currentQuestionIndex];

const submitButton = document.querySelector(".submit-btn");
const answerOptions = document.querySelectorAll('input[name="answer"]');

// Display question
function displayQuestion(){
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
    progressBar.style.width = ((currentQuestionIndex + 1) / questions.length) * 100 + "%";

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

submitButton.addEventListener("click",function(){
    const selectedAnswer = Array.from(answerOptions).find(option => option.checked); //gives selected radio input
    const feedbackElement = document.querySelector("#feedback");

    if(!selectedAnswer) {
        console.log("Please select an answer!");
    }
    else {
        const correctOption = Array.from(answerOptions).find(
            option => option.value.toLowerCase() === currentQuestion.correctAnswer
        );
        correctOption.parentElement.classList.add("correct");

        if (selectedAnswer.value.toLowerCase() === currentQuestion.correctAnswer) {
            feedbackElement.textContent = "Success 😀 Answer is correct!";
        }
        else {
            feedbackElement.textContent = "Fail 😞 Answer is wrong!";
            selectedAnswer.parentElement.classList.add("incorrect");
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
            }
        }, 5000);
    }
}); 