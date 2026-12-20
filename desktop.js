// ========================================
// ВИРТУАЛЬНЫЙ РАБОЧИЙ СТОЛ
// ========================================

const desktop = document.getElementById("virtualDesktop");
const startButton = document.getElementById("startButton");
const startMenu = document.getElementById("startMenu");

const appWindow = document.getElementById("desktopWindow");
const windowHeader = document.getElementById("windowHeader");
const windowTitle = document.getElementById("windowTitle");
const windowContent = document.getElementById("windowContent");

const minimizeButton = document.getElementById("minimizeWindow");
const maximizeButton = document.getElementById("maximizeWindow");
const closeButton = document.getElementById("closeWindow");

const runningApps = document.getElementById("runningApps");

const instruction = document.getElementById("desktopInstruction");
const taskNumber = document.getElementById("desktopTaskNumber");
const result = document.getElementById("desktopResult");
const hintButton = document.getElementById("desktopHint");
const finish = document.getElementById("desktopFinish");

// Текущее задание

let step = 1;

let currentApp = "";
let notepadText = "";

// ========================================
// СПИСОК ЗАДАНИЙ
// ========================================

const tasks = [

    "Нажмите кнопку «Пуск» в нижней части рабочего стола.",

    "В открывшемся меню найдите и запустите Блокнот.",

    "Напечатайте в Блокноте текст: Я учусь работать на компьютере",

    "Сверните окно Блокнота с помощью кнопки с горизонтальной чертой.",

    "Найдите Блокнот на панели задач и нажмите на него.",

    "Разверните окно на весь рабочий стол кнопкой с квадратом.",

    "Повторно нажмите кнопку разворачивания, чтобы вернуть прежний размер.",

    "Зажмите левую кнопку мыши на верхней панели окна и переместите его.",

    "Закройте окно Блокнота с помощью крестика.",

    "Откройте папку «Документы» двойным щелчком мыши."

];

// ========================================
// ПЕРЕХОД МЕЖДУ ЗАДАНИЯМИ
// ========================================

function nextTask() {

    clearHints();

    step++;

    if (step <= tasks.length) {

        taskNumber.textContent =
            "Задание " + step + " из " + tasks.length;

        instruction.textContent = tasks[step - 1];

        result.textContent =
            "✓ Предыдущее задание выполнено!";

        result.style.color = "green";

    } else {

        taskNumber.textContent = "Все задания выполнены!";

        instruction.textContent =
            "Поздравляем! Вы успешно прошли урок.";

        result.textContent = "";

        hintButton.classList.add("hidden");

        finish.classList.remove("hidden");

        localStorage.setItem(
            "desktopLesson",
            "completed"
        );

        finish.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }

}

// ========================================
// ЧАСЫ И ДАТА
// ========================================

function updateClock() {

    const now = new Date();

    document.getElementById("clockTime").textContent =
        now.toLocaleTimeString("ru-RU", {
            hour: "2-digit",
            minute: "2-digit"
        });

    document.getElementById("clockDate").textContent =
        now.toLocaleDateString("ru-RU");

}

updateClock();

setInterval(updateClock, 1000);

// ========================================
// МЕНЮ ПУСК
// ========================================

startButton.addEventListener("click", function () {

    startMenu.classList.toggle("hidden");

    if (step === 1 && !startMenu.classList.contains("hidden")) {
        nextTask();
    }

});

// Закрытие меню при нажатии за его пределами

desktop.addEventListener("click", function (event) {

    if (startMenu.contains(event.target)) return;

    if (startButton.contains(event.target)) return;

    startMenu.classList.add("hidden");

});

// ========================================
// ЗАПУСК ПРОГРАММ
// ========================================

function openApp(name) {

    if (currentApp === "Блокнот") {

        const editor = document.getElementById("desktopNotepad");

        if (editor) {
            notepadText = editor.value;
        }

    }

    currentApp = name;

    startMenu.classList.add("hidden");

    appWindow.classList.remove("hidden");

    appWindow.classList.remove("maximized");

    maximizeButton.textContent = "□";

    windowTitle.textContent = name;

    windowContent.innerHTML = "";

    // Создаём кнопку на панели задач

    runningApps.innerHTML = "";

    const appButton = document.createElement("button");

    appButton.id = "runningAppButton";

    appButton.textContent = name;

    runningApps.appendChild(appButton);

    appButton.addEventListener("click", function () {

        appWindow.classList.remove("hidden");

        if (step === 5 && currentApp === "Блокнот") {
            nextTask();
        }

    });

    // Блокнот

    if (name === "Блокнот") {

        const textarea = document.createElement("textarea");

        textarea.id = "desktopNotepad";

        textarea.placeholder = "Начните печатать здесь...";

        textarea.setAttribute("aria-label", "Текст Блокнота");

        textarea.value = notepadText;

        windowContent.appendChild(textarea);

        textarea.focus();

        if (step === 2) {
            nextTask();
        }

        textarea.addEventListener("input", function () {

            notepadText = textarea.value;

            if (
                step === 3 &&
                textarea.value.trim() ===
                "Я учусь работать на компьютере"
            ) {

                nextTask();

            }

        });

    }

    // Документы

    if (name === "Документы") {

        windowContent.innerHTML = `
            <h2>📁 Документы</h2>

            <p>📄 Список покупок.txt</p>

            <p>📄 Мои заметки.txt</p>

            <p>📁 Семейные фотографии</p>
        `;

    }

    // Этот компьютер

    if (name === "Этот компьютер") {

        windowContent.innerHTML = `
            <h2>🖥 Этот компьютер</h2>

            <p>💽 Локальный диск (C:)</p>

            <p>💽 Локальный диск (D:)</p>

            <p>📁 Документы</p>
        `;

    }

    // Корзина

    if (name === "Корзина") {

        windowContent.innerHTML = `
            <h2>🗑 Корзина</h2>

            <p>Корзина пуста.</p>
        `;

    }

    // Интернет

    if (name === "Интернет") {

        windowContent.innerHTML = `
            <h2>🌐 Интернет</h2>

            <p>Учебный браузер</p>

            <a href="internet.html">
                Перейти к уроку «Интернет»
            </a>
        `;

    }

    // Калькулятор

    if (name === "Калькулятор") {

        createCalculator();

    }

}

// ========================================
// ЯРЛЫКИ РАБОЧЕГО СТОЛА
// ========================================

document.getElementById("notepadIcon")
    .addEventListener("dblclick", function () {

        openApp("Блокнот");

    });

document.getElementById("documentsIcon")
    .addEventListener("dblclick", function () {

        openApp("Документы");

        if (step === 10) {
            nextTask();
        }

    });

document.getElementById("computerIcon")
    .addEventListener("dblclick", function () {

        openApp("Этот компьютер");

    });

document.getElementById("trashIcon")
    .addEventListener("dblclick", function () {

        openApp("Корзина");

    });

document.getElementById("calculatorIcon")
    .addEventListener("dblclick", function () {

        openApp("Калькулятор");

    });

document.getElementById("browserIcon")
    .addEventListener("dblclick", function () {

        openApp("Интернет");

    });

// ========================================
// ПРИЛОЖЕНИЯ В МЕНЮ ПУСК
// ========================================

document.getElementById("startNotepad")
    .addEventListener("click", function () {

        openApp("Блокнот");

    });

document.getElementById("startCalculator")
    .addEventListener("click", function () {

        openApp("Калькулятор");

    });

document.getElementById("startExplorer")
    .addEventListener("click", function () {
openApp("Документы");

    });

document.getElementById("startBrowser")
    .addEventListener("click", function () {

        openApp("Интернет");

    });

// ========================================
// СВОРАЧИВАНИЕ ОКНА
// ========================================

minimizeButton.addEventListener("click", function () {

    appWindow.classList.add("hidden");

    if (step === 4 && currentApp === "Блокнот") {

        nextTask();

    }

});

// ========================================
// РАЗВОРАЧИВАНИЕ ОКНА
// ========================================

maximizeButton.addEventListener("click", function () {

    appWindow.classList.toggle("maximized");

    const maximized =
        appWindow.classList.contains("maximized");

    if (maximized) {

        maximizeButton.textContent = "❐";

        maximizeButton.setAttribute(
            "aria-label",
            "Восстановить размер"
        );

        if (step === 6 && currentApp === "Блокнот") {

            nextTask();

        }

    } else {

        maximizeButton.textContent = "□";

        maximizeButton.setAttribute(
            "aria-label",
            "Развернуть"
        );

        if (step === 7 && currentApp === "Блокнот") {

            nextTask();

        }

    }

});

// ========================================
// ЗАКРЫТИЕ ОКНА
// ========================================

closeButton.addEventListener("click", function () {

    if (currentApp === "Блокнот") {

        const editor = document.getElementById(
            "desktopNotepad"
        );

        if (editor) {
            notepadText = editor.value;
        }

        if (step === 9) {
            nextTask();
        }

    }

    appWindow.classList.add("hidden");

    runningApps.innerHTML = "";

    currentApp = "";

});

// ========================================
// ПЕРЕМЕЩЕНИЕ ОКНА
// ========================================

let dragging = false;

let offsetX = 0;
let offsetY = 0;

let initialX = 0;
let initialY = 0;

windowHeader.addEventListener("pointerdown", function (event) {

    if (event.target.closest("button")) return;

    if (appWindow.classList.contains("maximized")) return;

    if (event.button !== 0) return;

    dragging = true;

    initialX = appWindow.offsetLeft;
    initialY = appWindow.offsetTop;

    offsetX = event.clientX - initialX;
    offsetY = event.clientY - initialY;

    windowHeader.setPointerCapture(event.pointerId);

});

windowHeader.addEventListener("pointermove", function (event) {

    if (!dragging) return;

    let x = event.clientX - offsetX;
    let y = event.clientY - offsetY;

    const maxX =
        desktop.clientWidth - appWindow.offsetWidth;

    const maxY =
        desktop.clientHeight - appWindow.offsetHeight - 65;

    x = Math.max(0, Math.min(x, maxX));
    y = Math.max(0, Math.min(y, maxY));

    appWindow.style.left = x + "px";
    appWindow.style.top = y + "px";

});

windowHeader.addEventListener("pointerup", function () {

    if (!dragging) return;

    dragging = false;

    const distance = Math.hypot(
        appWindow.offsetLeft - initialX,
        appWindow.offsetTop - initialY
    );

    if (
        step === 8 &&
        currentApp === "Блокнот" &&
        distance >= 10
    ) {

        nextTask();

    }

});

windowHeader.addEventListener("pointercancel", function () {

    dragging = false;

});

// ========================================
// ПОДСКАЗКИ
// ========================================

function clearHints() {

    desktop.querySelectorAll(".desktop-highlight")
        .forEach(function (element) {

            element.classList.remove("desktop-highlight");

        });

}

hintButton.addEventListener("click", function () {

    clearHints();

    const hints = {

        1: "startButton",
        2: "startNotepad",
        3: "desktopNotepad",
        4: "minimizeWindow",
        5: "runningAppButton",
        6: "maximizeWindow",
        7: "maximizeWindow",
        8: "windowHeader",
        9: "closeWindow",
        10: "documentsIcon"

    };

    if (step === 2) {
        startMenu.classList.remove("hidden");
    }

    if (step >= 3 && step <= 9) {

        if (currentApp !== "Блокнот") {
            openApp("Блокнот");
        }

        if (step !== 5) {
            appWindow.classList.remove("hidden");
        }

    }

    const element = document.getElementById(hints[step]);

    if (element) {

        element.classList.add("desktop-highlight");

        element.scrollIntoView({
            behavior: "smooth",
            block: "nearest"
        });

    }

});

// ========================================
// УЧЕБНОЕ ЗАВЕРШЕНИЕ РАБОТЫ
// ========================================

document.getElementById("shutdownButton")
    .addEventListener("click", function () {

        startMenu.classList.add("hidden");

        alert(
            "Это учебный компьютер. Настоящий компьютер не выключится."
        );

    });

// ========================================
// КАЛЬКУЛЯТОР
// ========================================

function createCalculator() {

    windowContent.innerHTML = `
        <div class="win-calculator">

            <div id="calcHistory"></div>

            <div id="calcDisplay" aria-live="polite">0</div>

            <div class="calc-buttons">

                <button class="calc-clear">C</button>
                <button>⌫</button>
                <button>±</button>
                <button class="calc-operation">÷</button>

                <button>7</button>
                <button>8</button>
                <button>9</button>
                <button class="calc-operation">×</button>

                <button>4</button>
                <button>5</button>
                <button>6</button>
                <button class="calc-operation">−</button>

                <button>1</button>
                <button>2</button>
                <button>3</button>
                <button class="calc-operation">+</button>

                <button>0</button>
                <button>,</button>
                <button class="calc-equals">=</button>

            </div>

        </div>
    `;

    const display = document.getElementById("calcDisplay");
    const history = document.getElementById("calcHistory");

    let current = "0";
    let first = null;
    let operation = null;
    let newNumber = false;

    function updateDisplay() {
        display.textContent = current.replace(".", ",");
    }

    function calculate() {

        const second = Number(current);
        let result;

        if (operation === "+") result = first + second;
        if (operation === "−") result = first - second;
        if (operation === "×") result = first * second;

        if (operation === "÷") {

            if (second === 0) {

                history.textContent = "На ноль делить нельзя";
                current = "0";
                first = null;
                operation = null;
                newNumber = true;

                updateDisplay();
                return false;
            }

            result = first / second;
        }

        history.textContent =
            `${first} ${operation} ${second} =`.replaceAll(".", ",");

        current = String(Number(result.toPrecision(12)));

        first = null;
        operation = null;
        newNumber = true;

        updateDisplay();
        return true;
    }

    function pressKey(key) {

        // Ввод цифр

        if (/^[0-9]$/.test(key)) {

          if (newNumber || current === "0") {

                if (newNumber && !operation) {
                    history.textContent = "";
                }

                current = key;
                newNumber = false;

            } else if (current.length < 12) {

                current += key;
            }
        }

        // Очистка

        else if (key === "C") {

            current = "0";
            first = null;
            operation = null;
            newNumber = false;
            history.textContent = "";
        }

        // Удаление последней цифры

        else if (key === "⌫") {

            if (!newNumber) {

                current = current.slice(0, -1);

                if (current === "" || current === "-") {
                    current = "0";
                }
            }
        }

        // Изменение знака числа

        else if (key === "±") {

            if (newNumber && operation) return;

            current = String(-Number(current));
        }

        // Дробные числа

        else if (key === ",") {

            if (newNumber) {

                current = "0";
                newNumber = false;

                if (!operation) history.textContent = "";
            }

            if (!current.includes(".")) {
                current += ".";
            }
        }

        // Математические операции

        else if (["+", "−", "×", "÷"].includes(key)) {

            if (operation && !newNumber) {
                if (!calculate()) return;
            }

            first = Number(current);
            operation = key;
            newNumber = true;

            history.textContent =
                current.replace(".", ",") + " " + key;
        }

        // Получение результата

        else if (key === "=") {

            if (operation && !newNumber) {
                calculate();
            }
        }

        updateDisplay();
    }

    windowContent.querySelectorAll(".calc-buttons button")
        .forEach(button => {

            button.type = "button";

            button.addEventListener("click", function () {
                pressKey(button.textContent.trim());
            });

        });

}
