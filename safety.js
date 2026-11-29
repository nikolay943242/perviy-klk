const questions = [
    {
        question: "Какой пароль наиболее надёжный?",
        answers: [
            "12345678",
            "password",
            "M7!kR9#vL2pQ"
        ],
        correct: 2,
        explanation: "Длинный случайный пароль сложнее подобрать."
    },
    {
        question: "Вам пришло сообщение с неизвестной ссылкой. Что делать?",
        answers: [
            "Перейти по ссылке",
            "Не открывать ссылку",
            "Переслать друзьям"
        ],
        correct: 1,
        explanation: "Неизвестная ссылка может вести на мошеннический сайт."
    },
    {
        question: "Вам звонят из банка и просят назвать код из СМС. Что делать?",
        answers: [
            "Назвать код",
            "Завершить звонок и самостоятельно связаться с банком",
            "Отправить код сообщением"
        ],
        correct: 1,
        explanation: "Никому нельзя сообщать коды подтверждения."
    },
    {
        question: "Вы выиграли приз, но сначала просят оплатить комиссию. Что делать?",
        answers: [
            "Оплатить комиссию",
            "Сообщить данные банковской карты",
            "Отказаться от предложения"
        ],
        correct: 2,
        explanation: "Предоплата за неожиданный выигрыш — признак мошенничества."
    },
    {
        question: "Незнакомец просит прислать фотографию паспорта. Что делать?",
        answers: [
            "Отправить фотографию",
            "Отказаться",
            "Опубликовать фотографию в интернете"
        ],
        correct: 1,
        explanation: "Не передавайте личные документы незнакомым людям."
    }
];

let currentQuestion = 0;

const questionNumber = document.getElementById("questionNumber");
const safetyQuestion = document.getElementById("safetyQuestion");
const safetyAnswers = document.getElementById("safetyAnswers");
const safetyResult = document.getElementById("safetyResult");
const nextSafety = document.getElementById("nextSafety");
const safetyTask = document.getElementById("safetyTask");
const safetyFinish = document.getElementById("safetyFinish");

function showQuestion() {
    const task = questions[currentQuestion];

    questionNumber.textContent =
        "Задание " + (currentQuestion + 1) + " из " + questions.length;

    safetyQuestion.textContent = task.question;
    safetyAnswers.innerHTML = "";
    safetyResult.textContent = "";
    nextSafety.classList.add("hidden");

    task.answers.forEach(function(answer, index) {
        const button = document.createElement("button");

        button.textContent = answer;

        button.addEventListener("click", function() {
            if (index === task.correct) {
                button.style.backgroundColor = "#d4edda";
                button.style.borderColor = "green";

                safetyResult.textContent =
                    "Правильно! " + task.explanation;

                safetyResult.style.color = "green";

                nextSafety.classList.remove("hidden");

                safetyAnswers.querySelectorAll("button").forEach(function(btn) {
                    btn.disabled = true;
                });

                if (currentQuestion === questions.length - 1) {
                    nextSafety.textContent = "Завершить урок";
                }

            } else {
                button.style.backgroundColor = "#f8d7da";
                button.style.borderColor = "red";

                safetyResult.textContent =
                    "Неверно. Попробуйте ещё раз!";

                safetyResult.style.color = "red";
                button.disabled = true;
            }
        });

        safetyAnswers.appendChild(button);
    });
}

nextSafety.addEventListener("click", function() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        safetyTask.classList.add("hidden");
        safetyFinish.classList.remove("hidden");

        localStorage.setItem("safetyLesson", "completed");
    }
});

showQuestion();
