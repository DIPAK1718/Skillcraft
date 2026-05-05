const quizData = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Transfer Machine Language",
            "Hyperlinks Text Mark Language",
            "None of these"
        ],
        correct: 0
    },
    {
        question: "What does CSS stand for?",
        options: [
            "Computer Style Sheets",
            "Cascading Style Sheets",
            "Creative Style System",
            "None of these"
        ],
        correct: 1
    },
    {
        question: "Which language is used to make web pages interactive?",
        options: [
            "Python",
            "Java",
            "JavaScript",
            "C plus plus"
        ],
        correct: 2
    },
    {
        question: "Which element is used to create a paragraph in HTML?",
        options: [
            "Paragraph tag",
            "Heading tag",
            "Division tag",
            "Span tag"
        ],
        correct: 0
    },
    {
        question: "Which company created JavaScript?",
        options: [
            "Microsoft",
            "Netscape",
            "Google",
            "Apple"
        ],
        correct: 1
    }
];
let currentQuestion = 0;
let score = 0;

function loadQuestion() {
    const q = quizData[currentQuestion];
    document.getElementById("question").innerText = q.question;

    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    q.options.forEach((opt, index) => {
        optionsDiv.innerHTML += `
            <label class="option">
                <input type="radio" name="answer" value="${index}">
                ${opt}
            </label>
        `;
    });
}

function submitAnswer() {
    const selected = document.querySelector('input[name="answer"]:checked');

    if (!selected) {
        alert("Please select an answer!");
        return;
    }

    if (parseInt(selected.value) === quizData[currentQuestion].correct) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        document.querySelector(".quiz-box").innerHTML = `
            <h2>Quiz Finished</h2>
            <p>Your Score: ${score} / ${quizData.length}</p>
        `;
    }
}

loadQuestion();