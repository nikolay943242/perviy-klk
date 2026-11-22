// Находим элементы страницы

const createButton = document.getElementById("createFolder");
const renameButton = document.getElementById("renameFolder");
const deleteButton = document.getElementById("deleteFolder");

const folderList = document.getElementById("folderList");
const instruction = document.getElementById("fileInstruction");
const result = document.getElementById("fileResult");
const finish = document.getElementById("filesFinish");
const openTrashButton = document.getElementById("openTrash");
const trashArea = document.getElementById("trashArea");
const trashList = document.getElementById("trashList");
const restoreButton = document.getElementById("restoreFolder");

let deletedFolder = null;

// Номер текущего задания
let step = 1;

// Выбранная папка
let selectedFolder = null;


// ВЫБОР ПАПКИ

folderList.addEventListener("click", function (event) {

    const folder = event.target.closest(".file-item");

    if (!folder) return;

    // Убираем старое выделение
    document.querySelectorAll(".file-item").forEach(function (item) {
        item.classList.remove("selected");
    });

    // Выделяем новую папку
    folder.classList.add("selected");

    selectedFolder = folder;

});


// ЗАДАНИЕ 1. СОЗДАТЬ ПАПКУ

createButton.addEventListener("click", function () {

    if (step !== 1) return;

    const name = prompt("Введите название новой папки:");

    if (name === null) return;

    if (name.trim() !== "Мои фото") {
        result.textContent = "Назовите папку «Мои фото».";
        result.style.color = "red";
        return;
    }

    const folder = document.createElement("div");

    folder.className = "file-item";
    folder.dataset.name = name.trim();
    folder.textContent = "📁 " + name.trim();

    folderList.appendChild(folder);

    result.textContent = "Отлично! Папка создана!";
    result.style.color = "green";

    step = 2;

    instruction.textContent =
        "Задание 2. Выберите папку «Мои фото» и переименуйте её в «Семейные фото».";

});


// ЗАДАНИЕ 2. ПЕРЕИМЕНОВАТЬ

renameButton.addEventListener("click", function () {

    if (step !== 2) return;

    if (!selectedFolder ||
        selectedFolder.dataset.name !== "Мои фото") {

        result.textContent = "Сначала выберите папку «Мои фото».";
        result.style.color = "red";
        return;
    }

    const name = prompt("Новое название папки:");

    if (name === null) return;

    if (name.trim() !== "Семейные фото") {
        result.textContent = "Введите название «Семейные фото».";
        result.style.color = "red";
        return;
    }

    selectedFolder.dataset.name = name.trim();
    selectedFolder.textContent = "📁 " + name.trim();

    result.textContent = "Отлично! Папка переименована!";
    result.style.color = "green";

    step = 3;

    instruction.textContent =
        "Задание 3. Откройте папку «Семейные фото» двойным щелчком.";

});


// ЗАДАНИЕ 3. ОТКРЫТЬ ПАПКУ

folderList.addEventListener("dblclick", function (event) {

    if (step !== 3) return;

    const folder = event.target.closest(".file-item");

    if (!folder ||
        folder.dataset.name !== "Семейные фото") {
        return;
    }

    result.textContent = "Отлично! Вы открыли папку!";
    result.style.color = "green";

    step = 4;

    instruction.textContent =
        "Задание 4. Выберите папку «Семейные фото» и нажмите «Удалить».";

});


// ЗАДАНИЕ 4. ПЕРЕМЕЩЕНИЕ В КОРЗИНУ

deleteButton.addEventListener("click", function () {

    if (step !== 4) return;

    if (!selectedFolder ||
        selectedFolder.dataset.name !== "Семейные фото") {

        result.textContent =
            "Сначала выберите папку «Семейные фото».";
        result.style.color = "red";
        return;
    }

    // Перемещаем папку в учебную корзину
    deletedFolder = selectedFolder;
    trashList.appendChild(deletedFolder);

    deletedFolder.classList.remove("selected");
    selectedFolder = null;

    result.textContent =
        "Папка перемещена в корзину!";
    result.style.color = "green";

    step = 5;

    instruction.textContent =
        "Задание 5. Откройте корзину и восстановите папку «Семейные фото».";

});
// ОТКРЫТИЕ КОРЗИНЫ

openTrashButton.addEventListener("click", function () {

    trashArea.classList.remove("hidden");

    folderList.classList.add("hidden");

});


// ЗАДАНИЕ 5. ВОССТАНОВЛЕНИЕ ПАПКИ

restoreButton.addEventListener("click", function () {

    if (step !== 5) return;

    if (!deletedFolder) return;

    // Возвращаем папку в документы
    folderList.appendChild(deletedFolder);

    deletedFolder = null;

    // Возвращаем обычный вид
    trashArea.classList.add("hidden");
    folderList.classList.remove("hidden");

    result.textContent =
        "Отлично! Вы восстановили папку!";
    result.style.color = "green";

    finish.classList.remove("hidden");

    localStorage.setItem("filesLesson", "completed");

    step = 6;

});