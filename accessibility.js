// ========================================
// СПЕЦИАЛЬНЫЕ ВОЗМОЖНОСТИ
// ========================================

document.addEventListener("DOMContentLoaded", function () {

    // Создаём панель управления

    const panel = document.createElement("div");

    panel.id = "accessibilityPanel";

    panel.innerHTML = `
        <button id="speakButton">
            🔊 Прочитать вслух
        </button>

        <button id="stopButton">
            ⏹️ Остановить
        </button>

        <button id="fontDecrease" aria-label="Уменьшить текст">
            А−
        </button>

        <button id="fontIncrease" aria-label="Увеличить текст">
            А+
        </button>

        <button id="contrastButton">
            ◐ Для слабовидящих
        </button>

        <button id="resetAccessibility">
            ↻ Сбросить настройки
        </button>

        <p id="accessibilityMessage" role="status"></p>
    `;

    document.body.prepend(panel);

    // ========================================
    // РАЗМЕР ТЕКСТА
    // ========================================

    let fontSize = Number(
        localStorage.getItem("siteFontSize")
    ) || 100;

    function applyFontSize() {

        document.documentElement.style.setProperty(
            "--text-scale",
            fontSize / 100
        );

        localStorage.setItem("siteFontSize", fontSize);
    }

    applyFontSize();

    document.getElementById("fontIncrease")
        .addEventListener("click", function () {

            if (fontSize < 200) {
                fontSize += 10;
                applyFontSize();
            }

        });

    document.getElementById("fontDecrease")
        .addEventListener("click", function () {

            if (fontSize > 80) {
                fontSize -= 10;
                applyFontSize();
            }

        });

    // ========================================
    // КОНТРАСТНЫЙ РЕЖИМ
    // ========================================

    const contrastButton =
        document.getElementById("contrastButton");

    function applyContrast(enabled) {

        document.body.classList.toggle(
            "high-contrast",
            enabled
        );

        contrastButton.setAttribute(
            "aria-pressed",
            String(enabled)
        );

        contrastButton.textContent = enabled
            ? "◐ Обычная версия"
            : "◐ Для слабовидящих";

        localStorage.setItem(
            "siteContrast",
            String(enabled)
        );
    }

    applyContrast(
        localStorage.getItem("siteContrast") === "true"
    );

    contrastButton.addEventListener("click", function () {

        const enabled =
            document.body.classList.contains("high-contrast");

        applyContrast(!enabled);

    });

    // ========================================
    // ГОЛОСОВОЕ СОПРОВОЖДЕНИЕ
    // ========================================

    const message =
        document.getElementById("accessibilityMessage");

    function getLessonText() {

        const finish = document.querySelector(
            "#finish:not(.hidden), " +
            "#keyboardFinish:not(.hidden), " +
            "#filesFinish:not(.hidden), " +
            "#internetFinish:not(.hidden), " +
            "#safetyFinish:not(.hidden), " +
            "#typingFinish:not(.hidden)"
        );

        if (finish && finish.offsetHeight > 0) {
            return finish.innerText;
        }

        // Урок безопасности

        const question =
            document.getElementById("safetyQuestion");

        if (question && question.offsetHeight > 0) {

            const answers = document.querySelectorAll(
                "#safetyAnswers button"
            );

            let text = question.innerText;

            answers.forEach(function (answer, index) {

                text += ". Вариант " +
                    (index + 1) + ". " +
                    answer.innerText;

            });

            return text;
        }

        // Горячие клавиши

        const hotkeys =
            document.getElementById("hotkeysSection");

        if (hotkeys && hotkeys.offsetHeight > 0) {

            return document.getElementById("hotkeyQuestion")
                .innerText + ". " +
                document.getElementById("hotkeyHint").innerText;

        }

        // Тренажёр печати

        const typing =
            document.getElementById("typingSection");

        if (typing && typing.offsetHeight > 0) {

            const hint =
                document.getElementById("typingHint");

            if (hint && hint.offsetHeight > 0) {
                return hint.innerText;
            }

            return "Напечатайте следующий текст. " +
                document.getElementById("typingText").innerText;

        }

        // Мышь, клавиатура, файлы и интернет

        const instructions = Array.from(
            document.querySelectorAll(".instruction")
        ).filter(function (item) {
            return item.offsetHeight > 0;
        });

        if (instructions.length > 0) {

            return instructions[
                instructions.length - 1
            ].innerText;

        }

        // Главная страница

        const main = document.querySelector("main");

        if (main) {
            return main.innerText;
        }

        return "Текст для чтения отсутствует.";
    }

    function speakText() {

        if (!("speechSynthesis" in window)) {

            message.textContent =
                "Ваш браузер не поддерживает озвучивание.";

            return;
        }

        window.speechSynthesis.cancel();

        const speech = new SpeechSynthesisUtterance(
            getLessonText()
        );

        speech.lang = "ru-RU";
        speech.rate = 0.85;
        speech.pitch = 1;
        speech.volume = 1;

        speech.onerror = function (event) {

            if (event.error === "canceled") return;
            if (event.error === "interrupted") return;

            message.textContent =
                "Не удалось воспроизвести голос. Проверьте настройки речи.";

        };

        message.textContent = "";

        window.speechSynthesis.speak(speech);

    }

    document.getElementById("speakButton")
        .addEventListener("click", speakText);

    document.getElementById("stopButton")
        .addEventListener("click", function () {

            if ("speechSynthesis" in window) {
                window.speechSynthesis.cancel();
            }

        });

    // Останавливаем голос при выходе со страницы

    window.addEventListener("pagehide", function () {

        if ("speechSynthesis" in window) {
            window.speechSynthesis.cancel();
        }

    });

    // ========================================
    // СБРОС НАСТРОЕК
    // ========================================

    document.getElementById("resetAccessibility")
        .addEventListener("click", function () {

            fontSize = 100;

            applyFontSize();
            applyContrast(false);

            message.textContent =
                "Стандартные настройки восстановлены.";

        });

});
