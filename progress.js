document.addEventListener("DOMContentLoaded", function () {

    // Список уроков
    const lessons = [
        "mouseLesson",
        "keyboardLesson",
        "filesLesson",
        "internetLesson"
    ];

    // Количество пройденных уроков
    let completed = 0;

    lessons.forEach(function (lesson) {

        if (localStorage.getItem(lesson) === "completed") {
            completed++;
        }

    });

    // Расчёт процента
    const percent = Math.round(
        completed / lessons.length * 100
    );

    // Обновление полоски прогресса
    const progressBar = document.getElementById("progressBar");
    const progressText = document.getElementById("progressText");

    progressBar.style.width = percent + "%";

    progressText.textContent =
        "Пройдено " + completed + " из " +
        lessons.length + " уроков (" + percent + "%)";

    // Обновление статуса урока мыши
    const mouseStatus = document.getElementById("mouseStatus");

    if (localStorage.getItem("mouseLesson") === "completed") {

        mouseStatus.textContent = "✓ Урок пройден";
        mouseStatus.classList.add("completed");

    } else {

        mouseStatus.textContent = "Не пройдено";
        mouseStatus.classList.remove("completed");

    }

});