document.addEventListener("DOMContentLoaded", function () {

    // Список уроков
    const lessons = [
        "mouseLesson",
        "keyboardLesson",
        "filesLesson",
        "internetLesson"
    ];

    // Считаем завершённые уроки
    let completed = 0;

    lessons.forEach(function (lesson) {

        if (localStorage.getItem(lesson) === "completed") {
            completed++;
        }

    });

    // Рассчитываем процент
    const percent = Math.round(
        completed / lessons.length * 100
    );

    // Находим элементы прогресса
    const progressBar = document.getElementById("progressBar");
    const progressText = document.getElementById("progressText");

    // Обновляем шкалу
    if (progressBar) {
        progressBar.style.width = percent + "%";
    }

    // Обновляем надпись
    if (progressText) {
        progressText.textContent =
            "Пройдено " + completed + " из " +
            lessons.length + " уроков (" + percent + "%)";
    }

});