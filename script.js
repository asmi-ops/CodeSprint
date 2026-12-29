const startButton = document.querySelector("#start-btn");

const welcomeScreen = document.querySelector(".welcome-content");

const quizScreen = document.querySelector(".quiz-screen");

startButton.addEventListener("click", function() {
    welcomeScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");
});
const topTimer = document.querySelector(".top-bar .timer");

startButton.addEventListener("click", function() {
    welcomeScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");
    topTimer.classList.add("hidden");
});