document.addEventListener("DOMContentLoaded", function () {

    const lessons = [
        ["mouseLesson", "mouseStatus"],
        ["keyboardLesson", "keyboardStatus"],
        ["filesLesson", "filesStatus"],
        ["internetLesson", "internetStatus"],
        ["safetyLesson", "safetyStatus"]
    ];

    let completed = 0;

    lessons.forEach(function (lesson) {

        const status = document.getElementById(lesson[1]);

        const isCompleted =
            localStorage.getItem(lesson[0]) === "completed";

        if (isCompleted) {
            completed++;
        }

        if (status) {
            if (isCompleted) {
                status.textContent = "✓ Урок пройден";
                status.classList.add("completed");
            } else {
                status.textContent = "Не пройдено";
                status.classList.remove("completed");
            }
        }

    });

    const percent = Math.round(
        completed / lessons.length * 100
    );

    document.getElementById("progressBar").style.width =
        percent + "%";

    document.getElementById("progressText").textContent =
        "Пройдено " + completed + " из " +
        lessons.length + " уроков (" + percent + "%)";

});
