
/* Design only: colours, keyboards, and moving between screens.
   The quiz itself stays in script.js. */

/* ---------- 1. Colours ---------- */

const palettes = [
    ["#FFA23F", "#FFC46B", "#F98A1F", "#FFF5E8", "#3A1F0A"],
    ["#B7A3E3", "#D6C9F5", "#F59AB8", "#F3EEFD", "#3A2A5C"],
    ["#97E2DE", "#C6F0EE", "#4FC3BF", "#EBFAF9", "#0B4A4D"],
    ["#F5A497", "#FBCFC8", "#F07F6E", "#FFF0ED", "#5A2019"],
    ["#F3A5BB", "#FAD1DD", "#EC7AA6", "#FFF0F5", "#5C1836"],
    ["#D2E374", "#E8F2AE", "#BBA3D6", "#F8FBE6", "#3B3A12"],
    ["#A9C6EC", "#D3E2F7", "#FFB878", "#EEF4FD", "#1D3A6B"]
];

let colour = 0;

function nextColour(key) {
    colour = (colour + 1) % palettes.length;

    ["--main", "--soft", "--deep", "--tint", "--ink"].forEach(function (name, i) {
        document.documentElement.style.setProperty(name, palettes[colour][i]);
    });

    key.classList.remove("jelly");
    void key.offsetWidth;
    key.classList.add("jelly");
}

function makeKey(label, style, size) {
    const key = document.createElement("button");
    key.type = "button";
    key.tabIndex = -1;
    key.className = ["key", style, size].join(" ").trim();
    key.textContent = label === "space" ? "" : label;
    key.dataset.key = label;

    key.addEventListener("click", function () {
        nextColour(key);
        type(label);
    });

    return key;
}

/* ---------- 2. Small keyboard ---------- */

const miniBoard = document.querySelector(".board.mini");

["{ }|deep", "( )", "[ ]", "< >", ";|alt", "//|alt", "#", "=", "+", "!|alt", "&&|deep", "space|space", "=>|deep"]
    .forEach(function (item) {
        const [label, style] = item.split("|");
        miniBoard.appendChild(makeKey(label, style));
    });

/* ---------- 3. Big keyboard and code screen ---------- */

const typedBox = document.createElement("div");
typedBox.className = "typed";
typedBox.setAttribute("aria-hidden", "true");
typedBox.innerHTML = "<b>&gt;</b><span></span><i></i>";

let typed = "";

function type(label) {
    if (label === "del") typed = typed.slice(0, -1);
    else if (label === "esc" || label === "enter") typed = "";
    else if (label === "space") typed += " ";
    else if (label.length === 1 && label !== "←" && label !== "→") typed += label;

    typed = typed.slice(-40);
    typedBox.querySelector("span").textContent = typed;
}

const fullBoard = document.createElement("div");
fullBoard.className = "board full";
fullBoard.setAttribute("aria-hidden", "true");

[
    "{|s }|s (|s )|s [|s ]|s <|s >|s =|s ;|s #|s :|s *|s /|s",
    "esc|m 1 2 3 4 5 6 7 8 9 0 del|m|w15",
    "tab|m|w15 q w e r t y u i o p",
    "caps|m|w15 a s d f g h j k l enter|m|w2",
    "shift|m|w2 z x c v b n m , . shift|m|w15",
    "ctrl|m|w15 alt|m space||space alt|m ←|m →|m"
].forEach(function (rowText) {
    const row = document.createElement("div");
    row.className = "row";

    rowText.split(" ").forEach(function (item) {
        const [label, style, size] = item.split("|");
        row.appendChild(makeKey(label, style, size));
    });

    fullBoard.appendChild(row);
});

const goLanguage = document.querySelector("#go-language");
goLanguage.after(typedBox, fullBoard);

/* ---------- 4. Background code symbols ---------- */

const backdrop = document.createElement("div");
backdrop.className = "backdrop";
backdrop.setAttribute("aria-hidden", "true");

[["{ }", 6, 10], ["</>", 84, 8], ["//", 10, 42], ["=>", 90, 40], ["#", 5, 72], [";", 93, 70], ["( )", 12, 88], ["[ ]", 82, 90]]
    .forEach(function (spot) {
        const mark = document.createElement("span");
        mark.textContent = spot[0];
        mark.style.left = spot[1] + "%";
        mark.style.top = spot[2] + "%";
        backdrop.appendChild(mark);
    });

document.body.prepend(backdrop);

/* ---------- 5. Screen navigation ---------- */

const steps = document.querySelectorAll(".step");
const changeButton = document.querySelector("#change-btn");

function showStep(number) {
    steps.forEach(function (step, i) {
        step.classList.toggle("hidden", i !== number);
    });

    highScoreButton.classList.remove("hidden");
    window.scrollTo(0, 0);
}

function leaveQuiz() {
    clearInterval(timerInterval);
    clearTimeout(nextTimeout);
    answered = true;

    [quizScreen, resultScreen, reviewScreen].forEach(function (screen) {
        screen.classList.add("hidden");
    });

    welcomeScreen.classList.remove("hidden");
}

history.replaceState(0, "");

function goTo(number) {
    history.pushState(number, "");
    showStep(number);
}

window.addEventListener("popstate", function (event) {
    leaveQuiz();
    showStep(Math.min(event.state || 0, 2));
});

goLanguage.addEventListener("click", function () {
    goTo(1);
});

languageCards.forEach(function (card) {
    card.addEventListener("click", function () {
        if (card.classList.contains("selected")) goTo(2);
    });
});

startButton.addEventListener("click", function () {
    if (!quizScreen.classList.contains("hidden")) {
        history.pushState(3, "");
    }
});

document.querySelectorAll(".back").forEach(function (button) {
    button.addEventListener("click", function () {
        history.back();
    });
});

changeButton.addEventListener("click", function () {
    history.go(-2);
});

/* ---------- 6. Real keyboard ---------- */

document.addEventListener("keydown", function (event) {
    const onStart = !welcomeScreen.classList.contains("hidden") &&
        !steps[0].classList.contains("hidden");

    if (!onStart || event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;

    const names = {
        " ": "space",
        Backspace: "del",
        Escape: "esc",
        Enter: "enter",
        ArrowLeft: "←",
        ArrowRight: "→"
    };

    const name = names[event.key] || event.key.toLowerCase();

    if (name === "tab" || name === "shift") return;

    if ((name === "space" || name === "enter") && event.target.closest("button")) return;

    const key = fullBoard.querySelector('[data-key="' + CSS.escape(name) + '"]');

    if (key) {
        event.preventDefault();
        nextColour(key);
        type(name);
    }
});
