// Всего уроков на сайте 
const totalLessons = 5;
// Считаем пройденные уроки 
let completedLessons = 0;
// Проверяем урок по работе с мышью 
const mouseCompleted = localStorage.getItem("mouseLesson");
// Если урок пройден 
if (mouseCompleted === "completed") {
    completedLessons++;

    const mouseStatus = document.getElementById("mouseStatus");

    mouseStatus.textContent = "✓ Пройдено";

    mouseStatus.classList.add("completed");
}
// Вычисляем процент 
const percent = (completedLessons / totalLessons) * 100;
// Заполняем шкалу 
document.getElementById("progressFill").style.width = percent + "%";
// Показываем результат 
document.getElementById("progressText").textContent = 
    "Пройдено " + completedLessons +
    " из " + totalLessons +
    " уроков (" + percent + "%)";