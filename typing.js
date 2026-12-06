// ========================================
// ТРЕНАЖЁР ПЕЧАТИ
// ========================================

const texts = {
    easy: [
        "мама дом окно книга стол",
        "ручка школа урок тетрадь",
        "кошка собака солнце небо"
    ],

    medium: [
        "Сегодня хорошая погода.",
        "Я учусь работать на компьютере.",
        "Интернет помогает находить информацию."
    ],

    hard: [
        "Компьютер помогает людям общаться, находить полезную информацию и решать повседневные задачи.",
        "Чтобы уверенно пользоваться компьютером, необходимо регулярно тренироваться и изучать новые возможности.",
        "Важно соблюдать правила безопасности в интернете и никогда не сообщать незнакомым людям свои пароли."
    ]
};

const typingText = document.getElementById("typingText");
const typingInput = document.getElementById("typingInput");
const typingTime = document.getElementById("typingTime");
const typingSpeed = document.getElementById("typingSpeed");
const typingErrors = document.getElementById("typingErrors");
const typingAccuracy = document.getElementById("typingAccuracy");
const typingProgress = document.getElementById("typingProgress");
const typingResult = document.getElementById("typingResult");
const nextTyping = document.getElementById("nextTyping");

let currentLevel = "easy";
let currentText = "";
let startTime = null;
let timer = null;
let finished = false;
let totalErrors = 0;
let totalTyped = 0;
let previousInput = "";

// Выбор уровня сложности

function startTyping(level) {

    clearInterval(timer);

    currentLevel = level;

const freeSettings = document.getElementById("freeSettings");

    freeSettings.classList.toggle("hidden", level !== "free");

    if (level === "free") {

        currentText = generateFreeText();

        if (!currentText) {
            typingInput.value = "";
            typingInput.disabled = true;
            typingText.textContent = "";
            nextTyping.classList.add("hidden");
            return;
        }

    } else {

        const variants = texts[level];

        currentText =
            variants[Math.floor(Math.random() * variants.length)];

    }

    startTime = null;
    timer = null;
    finished = false;
    totalErrors = 0;
    totalTyped = 0;
    previousInput = "";

    typingInput.value = "";
    typingInput.disabled = false;
    typingInput.maxLength = currentText.length;

    typingTime.textContent = "0 сек.";
    typingSpeed.textContent = "0 симв./мин.";
    typingErrors.textContent = "0";
    typingAccuracy.textContent = "100%";
    typingProgress.style.width = "0%";
    typingResult.textContent = "";

    nextTyping.classList.add("hidden");

    document.querySelectorAll(".typing-levels button")
        .forEach(function(button) {
            button.classList.remove("active");
        });

    document.getElementById(level + "Level")
        .classList.add("active");

    renderText();
}

// Подсветка символов

function renderText() {
    updateTypingHint();

    typingText.innerHTML = "";

    const typed = typingInput.value;

    currentText.split("").forEach(function(char, index) {

        const span = document.createElement("span");

        span.textContent = char;

        if (index < typed.length) {

            if (typed[index] === char) {
                span.className = "typing-correct";
            } else {
                span.className = "typing-wrong";
            }

        } else if (index === typed.length) {

            span.className = "typing-current";

        }

        typingText.appendChild(span);

    });

}

// Обновление статистики

function updateStats() {

    const typed = typingInput.value;

    let correct = 0;

    for (let i = 0; i < typed.length; i++) {

        if (typed[i] === currentText[i]) {
            correct++;
        }

    }

    const elapsed = startTime
        ? Math.max(1, (Date.now() - startTime) / 1000)
        : 0;

    const speed = elapsed > 0
        ? Math.round(correct / elapsed * 60)
        : 0;

    const accuracy = totalTyped > 0
        ? Math.round((totalTyped - totalErrors) / totalTyped * 100)
        : 100;

    typingTime.textContent =
        Math.floor(elapsed) + " сек.";

    typingSpeed.textContent =
        speed + " симв./мин.";

    typingErrors.textContent = totalErrors;

    typingAccuracy.textContent = accuracy + "%";

    typingProgress.style.width =
        (correct / currentText.length * 100) + "%";

}

// Проверка вводимого текста

typingInput.addEventListener("input", function () {

    if (finished) return;

    if (!startTime && typingInput.value.length > 0) {

        startTime = Date.now();

        timer = setInterval(updateStats, 1000);

    }

    const typed = typingInput.value;

    // Учитываем новые и исправленные символы

    for (let i = 0; i < typed.length; i++) {

        if (typed[i] !== previousInput[i]) {

            totalTyped++;

            if (typed[i] !== currentText[i]) {
                totalErrors++;
            }

        }

    }

    previousInput = typed;

    renderText();
    updateStats();

    if (typed === currentText) {

        finished = true;

        clearInterval(timer);

        typingInput.disabled = true;

        typingResult.textContent =
            "✓ Отлично! Вы успешно напечатали текст!";

        typingResult.style.color = "green";

        nextTyping.classList.remove("hidden");

    }

});

// Запрет вставки готового текста

typingInput.addEventListener("paste", function(event) {
    event.preventDefault();
});

typingInput.addEventListener("drop", function(event) {
    event.preventDefault();
});

// Кнопки выбора уровня

document.getElementById("easyLevel")
    .addEventListener("click", function() {
        startTyping("easy");
    });

document.getElementById("mediumLevel")
    .addEventListener("click", function() {
        startTyping("medium");
    });

document.getElementById("hardLevel")
    .addEventListener("click", function() {
        startTyping("hard");
    });

document.getElementById("restartTyping")
    .addEventListener("click", function() {
        startTyping(currentLevel);
    });


// ========================================
// ТРЕНАЖЁР ГОРЯЧИХ КЛАВИШ
// ========================================

const hotkeys = [
    {
        question: "Скопируйте текст",
        key: "C",
        code: "KeyC",
        hint: "Ctrl + C — копирование"
    },
    {
        question: "Вставьте текст",
        key: "V",
        code: "KeyV",
        hint: "Ctrl + V — вставка"
    },
    {
        question: "Вырежьте текст",
        key: "X",
        code: "KeyX",
        hint: "Ctrl + X — вырезание"
    },
    {
        question: "Отмените последнее действие",
        key: "Z",
        code: "KeyZ",
        hint: "Ctrl + Z — отмена действия"
    },
    {
        question: "Выделите весь текст",
        key: "A",
        code: "KeyA",
        hint: "Ctrl + A — выделение всего текста"
    },
    {
        question: "Сохраните документ",
        key: "S",
        code: "KeyS",
        hint: "Ctrl + S — сохранение"
    },
    {
        question: "Выполните поиск",
        key: "F",
        code: "KeyF",
        hint: "Ctrl + F — поиск"
    },
    {
        question: "Отправьте документ на печать",
        key: "P",
        code: "KeyP",
        hint: "Ctrl + P — печать"
    }
];

const hotkeysSection =
    document.getElementById("hotkeysSection");

const hotkeyInput =
    document.getElementById("hotkeyInput");

const hotkeyResult =
    document.getElementById("hotkeyResult");

const nextHotkey =
    document.getElementById("nextHotkey");

let currentHotkey = 0;
let hotkeyCompleted = false;

// Показ задания

function showHotkey() {

    const task = hotkeys[currentHotkey];

    hotkeyCompleted = false;

    document.getElementById("hotkeyNumber")
        .textContent =
        "Сочетание " + (currentHotkey + 1) +
        " из " + hotkeys.length;

    document.getElementById("hotkeyQuestion")
        .textContent = task.question;

    document.getElementById("hotkeyCombination")
        .innerHTML =
        '<span class="keyboard-key">Ctrl</span>' +
        ' + ' +
        '<span class="keyboard-key">' +
        task.key +
        '</span>';

    document.getElementById("hotkeyHint")
        .textContent = task.hint;

    hotkeyInput.value = "";
    hotkeyResult.textContent = "";

    nextHotkey.classList.add("hidden");

    hotkeyInput.focus();

}

// Переход к горячим клавишам

nextTyping.addEventListener("click", function() {

    document.getElementById("typingSection")
        .classList.add("hidden");

    hotkeysSection.classList.remove("hidden");

    currentHotkey = 0;
showHotkey();

});

// Проверка сочетания клавиш

hotkeyInput.addEventListener("keydown", function(event) {

    if (!event.ctrlKey) return;

    event.preventDefault();

    if (hotkeyCompleted) return;
    if (event.repeat) return;

    if (event.code === "ControlLeft") return;
    if (event.code === "ControlRight") return;
    
    const task = hotkeys[currentHotkey];

    if (event.code === task.code &&
        !event.altKey &&
        !event.shiftKey &&
        !event.metaKey) {

        hotkeyCompleted = true;

        hotkeyResult.textContent =
            "✓ Правильно! Вы нажали нужные клавиши!";

        hotkeyResult.style.color = "green";

        nextHotkey.classList.remove("hidden");

        if (currentHotkey === hotkeys.length - 1) {

            nextHotkey.textContent = "Завершить урок";

        } else {

            nextHotkey.textContent = "Следующее сочетание";

        }

    } else {

        hotkeyResult.textContent =
            "Неверное сочетание. Попробуйте ещё раз!";

        hotkeyResult.style.color = "red";

    }

});

// Следующее задание

nextHotkey.addEventListener("click", function() {

    currentHotkey++;

    if (currentHotkey < hotkeys.length) {

        showHotkey();

    } else {

        hotkeysSection.classList.add("hidden");

        document.getElementById("typingFinish")
            .classList.remove("hidden");

        localStorage.setItem("typingLesson", "completed");

    }

});

// ========================================
// СВОБОДНЫЙ РЕЖИМ
// ========================================

function generateFreeText() {

    const lower = document.getElementById("freeLower").checked;
    const upper = document.getElementById("freeUpper").checked;
    const punctuation = document.getElementById("freePunctuation").checked;
    const numbers = document.getElementById("freeNumbers").checked;
    const length = document.getElementById("freeLength").value;

    const result = document.getElementById("freeSettingsResult");

    const words = [
        "мама", "дом", "окно", "книга",
        "стол", "солнце", "компьютер",
        "телефон", "интернет", "работа",
        "семья", "город", "школа",
        "привет", "погода", "друзья"
    ];

    const signs = [".", ",", "!", "?", ":", ";", '"', "(", ")"];

    let count = 10;

    if (length === "short") count = 5;
    if (length === "long") count = 20;

    let parts = [];

    if (lower) {
        parts.push(words[Math.floor(Math.random() * words.length)]);
    }

    if (upper) {
        parts.push(words[Math.floor(Math.random() * words.length)].toUpperCase());
    }

    if (punctuation) {
        parts.push(signs[Math.floor(Math.random() * signs.length)]);
    }

    if (numbers) {
        parts.push(String(Math.floor(Math.random() * 1000)));
    }

    if (parts.length === 0) {

        result.textContent = "Выберите хотя бы один параметр тренировки.";
        result.style.color = "red";

        return "";

    }

    result.textContent = "";

let generated = [];

const generators = [];

if (lower) {
    generators.push(function() {
        return words[Math.floor(Math.random() * words.length)];
    });
}

if (upper) {
    generators.push(function() {
        return words[Math.floor(Math.random() * words.length)]
            .toUpperCase();
    });
}

if (punctuation) {
    generators.push(function() {
        return signs[Math.floor(Math.random() * signs.length)];
    });
}

if (numbers) {
    generators.push(function() {
        return String(Math.floor(Math.random() * 1000));
    });
}

for (let i = 0; i < count; i++) {

    const generator =
        generators[i % generators.length];

    generated.push(generator());

}

for (let i = generated.length - 1; i > 0; i--) {

    const j = Math.floor(Math.random() * (i + 1));

    const temp = generated[i];
    generated[i] = generated[j];
    generated[j] = temp;

}

return generated.join(" ");  

}

// Кнопка свободного режима

document.getElementById("freeLevel")
    .addEventListener("click", function() {

        startTyping("free");

    });

// Генерация нового текста

document.getElementById("generateFreeText")
    .addEventListener("click", function() {

        startTyping("free");

    });


// ========================================
// ПОДСКАЗКИ ПО КЛАВИАТУРЕ
// ========================================

function updateTypingHint() {

    const hint = document.getElementById("typingHint");
    const hintText = document.getElementById("typingHintText");
    const hintKeys = document.getElementById("typingHintKeys");

    const enabled = document.getElementById("freeHints").checked;
    const char = currentText[typingInput.value.length];

    hintKeys.innerHTML = "";

    if (currentLevel !== "free") {
        hint.classList.add("hidden");
        return;
    }

    if (!enabled) {
        hint.classList.add("hidden");
        return;
    }

    if (!char) {
        hint.classList.add("hidden");
        return;
    }

    hint.classList.remove("hidden");

    const signs = {
        ".": ["."],
        ",": ["Shift", "."],
        "!": ["Shift", "1"],
        '"': ["Shift", "2"],
        "№": ["Shift", "3"],
        ";": ["Shift", "4"],
        "%": ["Shift", "5"],
        ":": ["Shift", "6"],
        "?": ["Shift", "7"],
        "(": ["Shift", "9"],
        ")": ["Shift", "0"]
    };

    let keys = [];

    if (signs[char]) {

        keys = signs[char];

        hintText.textContent =
            "Чтобы напечатать «" + char +
            "», нажмите " + keys.join(" + ") + ".";

    } else if (/[А-ЯЁ]/.test(char)) {

        keys = ["Shift", char];

        hintText.textContent =
            "Выключите Caps Lock. Удерживайте Shift и нажмите букву " + char + ".";

    } else if (/[а-яё]/.test(char)) {

        keys = [char.toUpperCase()];

        hintText.textContent =
            "Выключите Caps Lock и нажмите букву " + char + " без Shift.";

    } else if (char === " ") {

        keys = ["Пробел"];

        hintText.textContent = "Нажмите пробел.";

    } else {

        keys = [char];

        hintText.textContent =
            "Нажмите клавишу " + char + ".";

    }

    keys.forEach(function(key, index) {

        if (index > 0) {
            const plus = document.createElement("strong");
            plus.textContent = "+";
            hintKeys.appendChild(plus);
        }

        const element = document.createElement("span");

        element.className = "hint-key";
        element.textContent = key;

        hintKeys.appendChild(element);

    });

}

    if (!enabled) {
        hint.classList.add("hidden");
        return;
    }

    if (!char) {
        hint.classList.add("hidden");
        return;
    }

    hint.classList.remove("hidden");

    const signs = {
        ".": "Нажмите клавишу точки рядом с правым Shift.",
        ",": "Удерживайте Shift и нажмите клавишу точки.",
        "!": "Удерживайте Shift и нажмите 1.",
        '"': "Удерживайте Shift и нажмите 2.",
        ";": "Удерживайте Shift и нажмите 4.",
        ":": "Удерживайте Shift и нажмите 6.",
        "?": "Удерживайте Shift и нажмите 7.",
        "(": "Удерживайте Shift и нажмите 9.",
        ")": "Удерживайте Shift и нажмите 0."
    };

    if (signs[char]) {

        hintText.textContent = signs[char];

    } else if (/[А-ЯЁ]/.test(char)) {

        hintText.textContent =
            "Выключите Caps Lock. Удерживайте Shift и нажмите букву " + char + ".";

    } else if (/[а-яё]/.test(char)) {

        hintText.textContent =
            "Выключите Caps Lock и нажмите букву " + char + " без Shift.";

    } else if (char === " ") {

        hintText.textContent = "Нажмите пробел.";

    } else {

        hintText.textContent = "Нажмите клавишу " + char + ".";

    }

}

document.getElementById("freeHints")
    .addEventListener("change", updateTypingHint);


// Запуск тренажёра

startTyping("easy");
