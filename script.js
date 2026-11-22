// Находим элементы первого задания
const button = document.getElementById("trainingButton");
const result = document.getElementById("result");

// Находим второе задание
const task2 = document.getElementById("task2");

// Находим элементы второго задания
const doubleButton = document.getElementById("doubleButton");
const result2 = document.getElementById("result2");
const task3 = document.getElementById("task3");
const dragObject = document.getElementById("dragObject");
const dropZone = document.getElementById("dropZone");
const result3 = document.getElementById("result3");

// Четвёртое задание
const task4 = document.getElementById("task4");
const scrollBox = document.getElementById("scrollBox");
const result4 = document.getElementById("result4");

// Экран завершения
const finish = document.getElementById("finish");

// ОДИНОЧНЫЙ ЩЕЛЧОК

button.addEventListener("click", function () {

    result.textContent = "Отлично! Одиночный щелчок выполнен.";

    task2.classList.remove("hidden");

});


// ДВОЙНОЙ ЩЕЛЧОК

doubleButton.addEventListener("dblclick", function () {

    result2.textContent = "Отлично! Двойной щелчок выполнен.";

});
doubleButton.addEventListener("dblclick", function () {

    result2.textContent = "Отлично! Двойной щелчок выполнен.";

    task3.classList.remove("hidden");

});
// ПЕРЕТАСКИВАНИЕ

dragObject.addEventListener("dragstart", function (event) {

    event.dataTransfer.setData("text", "dragObject");

});


dropZone.addEventListener("dragover", function (event) {

    event.preventDefault();

});


dropZone.addEventListener("drop", function (event) {

    event.preventDefault();

    dropZone.appendChild(dragObject);

    result3.textContent = "Отлично! Вы научились перетаскивать объекты.";

    // Показываем четвёртое задание
    task4.classList.remove("hidden");
});

// ЗАДАНИЕ 4. ПРОКРУТКА
let scrollCompleted = false;
scrollBox.addEventListener("scroll", function () {
    // Насколько прокрутили текст
    let position = scrollBox.scrollTop;

    // Высота видимой области
    let height = scrollBox.clientHeight;

    // Полная высота текста
    let total = scrollBox.scrollHeight;

    // Проверяем достижение конца
    if (position + height >= total - 10 && !scrollCompleted) {

        scrollCompleted = true;

        // Сообщение об успехе
        result4.textContent = "Отлично! Задание выполнено!";

        // Показываем поздравление
        finish.classList.remove("hidden");

        // Сохраняем результат
        localStorage.setItem("mouseLesson", "completed");

    }
});
