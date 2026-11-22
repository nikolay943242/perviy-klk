// Элементы учебного браузера

const addressInput = document.getElementById("addressInput");
const goButton = document.getElementById("browserGo");
const backButton = document.getElementById("browserBack");

const content = document.getElementById("browserContent");
const instruction = document.getElementById("internetInstruction");
const result = document.getElementById("internetResult");
const finish = document.getElementById("internetFinish");

// Текущее задание
let step = 1;


// ЗАДАНИЕ 1. ВВОД АДРЕСА

function openWebsite() {

    if (step !== 1) return;

    let address = addressInput.value.trim().toLowerCase();

    if (address !== "example.com" &&
        address !== "https://example.com") {

        result.textContent =
            "Введите адрес example.com";
        result.style.color = "red";
        return;
    }

    content.innerHTML = `
        <h2>Учебный сайт</h2>
        <p>Вы успешно открыли страницу!</p>

        <p>Найдите информацию о погоде.</p>

        <input
            type="text"
            id="searchInput"
            placeholder="Что хотите найти?"
        >

        <button id="searchButton">
            Найти
        </button>
    `;

    result.textContent =
        "Отлично! Вы ввели адрес сайта!";
    result.style.color = "green";

    step = 2;

    instruction.textContent =
        "Задание 2. Введите слово «погода» в строку поиска и нажмите «Найти».";

}


// Переход по кнопке
goButton.addEventListener("click", openWebsite);

// Переход по Enter
addressInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        openWebsite();
    }

});


// ЗАДАНИЕ 2. ПОИСК ИНФОРМАЦИИ

content.addEventListener("click", function (event) {

    if (event.target.id === "searchButton" && step === 2) {

        const searchInput =
            document.getElementById("searchInput");

        if (searchInput.value.trim().toLowerCase() !== "погода") {

            result.textContent =
                "Попробуйте найти слово «погода».";
            result.style.color = "red";
            return;
        }

        content.innerHTML = `
            <h2>Результаты поиска</h2>

            <a href="#" class="search-result" id="weatherLink">
                Прогноз погоды
            </a>

            <a href="#" class="search-result">
                Новости
            </a>
        `;

        result.textContent =
            "Отлично! Вы нашли результаты поиска!";
        result.style.color = "green";

        step = 3;

        instruction.textContent =
            "Задание 3. Нажмите на ссылку «Прогноз погоды».";

    }

});


// ЗАДАНИЕ 3. ОТКРЫТИЕ ССЫЛКИ

content.addEventListener("click", function (event) {

    if (event.target.id === "weatherLink" && step === 3) {

        event.preventDefault();

        content.innerHTML = `
            <h2>Прогноз погоды</h2>

            <p>Сегодня солнечно и тепло.</p>

            <p>Температура: +20 °C</p>
        `;

        result.textContent =
            "Отлично! Вы открыли ссылку!";
        result.style.color = "green";

        step = 4;

        instruction.textContent =
            "Задание 4. Нажмите кнопку «Назад», чтобы вернуться к результатам поиска.";

    }

});


// ЗАДАНИЕ 4. КНОПКА НАЗАД

backButton.addEventListener("click", function () {

    if (step !== 4) return;

    content.innerHTML = `
        <h2>Результаты поиска</h2>

        <p>Вы вернулись на предыдущую страницу!</p>

        <a href="#" class="search-result">
            Прогноз погоды
        </a>
    `;

    result.textContent =
        "Отлично! Вы научились возвращаться назад!";
    result.style.color = "green";

    finish.classList.remove("hidden");

    localStorage.setItem("internetLesson", "completed");

    step = 5;

});