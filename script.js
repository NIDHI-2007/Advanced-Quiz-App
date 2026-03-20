const restartBtn = document.getElementById("restartBtn");
const timerEl = document.getElementById("timer");
const questionEl = document.getElementById("question");
const options = document.querySelectorAll(".option");
const nextBtn = document.getElementById("nextBtn");
const scoreEl = document.getElementById("score");
const progressBar = document.querySelector(".progress-bar");
progressBar.style.width = "100%";

const questions = [
    {
        question: "What is Javascript?",
        options: ["Language", "Library", "Framework", "Database"],
        answer: "Language"
    },
    {
        question: "Which keyword declares a variable?",
        options: ["var", "loop", "if", "html"],
        answer: "var"
    },
    {
        question: "Which is a JavaScript framework?",
        options: ["React", "HTML", "CSS", "SQL"],
        answer: "React"
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;
let time = 10;
let timer;

function startTimer() {
    time = 10;
    timerEl.innerText = time;

    timer = setInterval(() => {
        time--;
        timerEl.innerText = time;

        if (time === 0) {
            clearInterval(timer);
            autoNext();
        }
    }, 1000);
}

function showQuestion() {

    clearInterval(timer);

    answered = false;
    scoreEl.innerText = ""; 

    const current = questions[currentQuestion];
    questionEl.innerText = current.question;

    options.forEach((btn, index) => {
        btn.innerText = current.options[index];
        btn.classList.remove("correct", "wrong");
        btn.disabled = false;
        btn.style.display = "block";
    });

    let progress = ((currentQuestion) / questions.length) * 100;
    progressBar.style.width = progress + "%";

    startTimer();
}

function checkAnswer(e) {

    if (answered) return;

    answered = true;
    clearInterval(timer);

    const selected = e.target.innerText;
    const correct = questions[currentQuestion].answer;

    if (selected === correct) {
        e.target.classList.add("correct");
        score++;

        setTimeout(() => {
            nextQuestion();
        }, 800);

    } else {
        e.target.classList.add("wrong");

        options.forEach(btn => {
            if (btn.innerText === correct) {
                btn.classList.add("correct");
            }
            btn.disabled = true;
        });
    }
}

// ================= NEXT =================
function nextQuestion() {

    currentQuestion++;

    if (currentQuestion >= questions.length) {
        showResult();
        return;
    }

    showQuestion();
}

function showResult() {

    clearInterval(timer);

    questionEl.innerHTML = `
        <h2>🎉 Quiz Finished!</h2>
        <p>Score: ${score} / ${questions.length}</p>
    `;

    options.forEach(btn => {
        btn.style.display = "none";
    });

    nextBtn.style.display = "none";
    restartBtn.style.display = "block";

    progressBar.style.width = "100%";
}

function autoNext() {

    options.forEach(btn => {
        btn.disabled = true;
    });

    setTimeout(() => {
        nextQuestion();
    }, 800);
}

function restartQuiz() {

    currentQuestion = 0;
    score = 0;

    restartBtn.style.display = "none";
    nextBtn.style.display = "block";

    progressBar.style.width = "0%";

    showQuestion();
}

options.forEach(btn => {
    btn.addEventListener("click", checkAnswer);
});

nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", restartQuiz);

restartBtn.style.display = "none";
showQuestion();