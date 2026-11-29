document.addEventListener("DOMContentLoaded", function () {

    // Список уроков и их статусов
    const lessons = [
        ["mouseLesson", "mouseStatus"],
        ["keyboardLesson", "keyboardStatus"],
        ["filesLesson", "filesStatus"],
        ["internetLesson", "internetStatus"]
    ];

    // Количество пройденных уроков
    let completed = 0;

    // Проверяем каждый урок
    lessons.forEach(function (lesson) {

        const status = document.getElementById(lesson[1]);

        if (localStorage.getItem(lesson[0]) === "completed") {

            completed++;

            if (status) {
                status.textContent = "✓ Урок пройден";
                status.classList.add("completed");
            }

        } else {

            if (status) {
                status.textContent = "Не пройдено";
                status.classList.remove("completed");
            }

        }

    });

    // Рассчитываем процент прохождения
    const percent = Math.round(
        completed / lessons.length * 100
    );

    // Обновляем шкалу прогресса
    const progressBar = document.getElementById("progressBar");
    const progressText = document.getElementById("progressText");

    if (progressBar) {
        progressBar.style.width = percent + "%";
    }

    if (progressText) {
        progressText.textContent =
            "Пройдено " + completed + " из " +
            lessons.length + " уроков (" + percent + "%)";
    }

});
