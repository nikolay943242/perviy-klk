const letterInput = document.getElementById("letterInput");
const result1 = document.getElementById("keyboardResult1");

const task2 = document.getElementById("keyboardTask2");

const wordInput = document.getElementById("wordInput");
const result2 = document.getElementById("keyboardResult2");


// ЗАДАНИЕ 1. НАЙТИ БУКВУ А

letterInput.addEventListener("input", function () {

    let letter = letterInput.value.toUpperCase();

    if (letter === "А") {

        result1.textContent = "Отлично! Вы нашли букву А!";
        result1.style.color = "green";

        task2.classList.remove("hidden");

    } else {

        result1.textContent = "Попробуйте ещё раз!";
        result1.style.color = "red";

    }

});


// ЗАДАНИЕ 2. НАПЕЧАТАТЬ СЛОВО КОТ

wordInput.addEventListener("input", function () {

    let word = wordInput.value.toUpperCase();

    if (word === "КОТ") {

        result2.textContent = "Отлично! Слово написано правильно!";
        result2.style.color = "green";
        // Открываем третье задание
        task3.classList.remove("hidden");

        // Переводим курсор в следующее поле
        backspaceInput.focus();

    } else {

        result2.textContent = "Продолжайте печатать...";
        result2.style.color = "#555";

    }

});
// НАХОДИМ НОВЫЕ ЭЛЕМЕНТЫ

const task3 = document.getElementById("keyboardTask3");
const task4 = document.getElementById("keyboardTask4");
const task5 = document.getElementById("keyboardTask5");

const backspaceInput = document.getElementById("backspaceInput");
const enterInput = document.getElementById("enterInput");
const sentenceInput = document.getElementById("sentenceInput");

const result3 = document.getElementById("keyboardResult3");
const result4 = document.getElementById("keyboardResult4");
const result5 = document.getElementById("keyboardResult5");

const keyboardFinish = document.getElementById("keyboardFinish");


// ЗАДАНИЕ 3. BACKSPACE

let backspaceCompleted = false;

backspaceInput.addEventListener("keydown", function (event) {

    if (
        event.key === "Backspace" &&
        backspaceInput.value === "КОТТ" &&
        !backspaceCompleted
    ) {

        backspaceCompleted = true;

        result3.textContent =
            "Отлично! Вы использовали Backspace!";

        result3.style.color = "green";

        task4.classList.remove("hidden");

        enterInput.focus();
    }

});


// ЗАДАНИЕ 4. ENTER

let enterCompleted = false;

enterInput.addEventListener("keydown", function (event) {

    if (
        event.key === "Enter" &&
        enterInput.value.toUpperCase() === "ГОТОВО" &&
        !enterCompleted
    ) {

        enterCompleted = true;

        result4.textContent =
            "Отлично! Вы нажали Enter!";

        result4.style.color = "green";

        task5.classList.remove("hidden");

        sentenceInput.focus();
    }

});


// ЗАДАНИЕ 5. SHIFT И ПРОБЕЛ

let shiftUsed = false;
let spaceUsed = false;
let sentenceCompleted = false;

sentenceInput.addEventListener("keydown", function (event) {

    if (event.key === "Shift") {
        shiftUsed = true;
    }

    if (event.key === " ") {
        spaceUsed = true;
    }

});

sentenceInput.addEventListener("input", function () {

    if (
        sentenceInput.value === "Привет мир" &&
        shiftUsed &&
        spaceUsed &&
        !sentenceCompleted
    ) {

        sentenceCompleted = true;

        result5.textContent =
            "Отлично! Все задания выполнены!";

        result5.style.color = "green";

        keyboardFinish.classList.remove("hidden");

        localStorage.setItem(
            "keyboardLesson",
            "completed"
        );
    }

});