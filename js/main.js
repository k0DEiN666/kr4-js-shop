(function () {
    "use strict";

    // Сообщаем CSS, что JavaScript включён.
    document.documentElement.classList.add("js");

    // Находим кнопку мобильного меню и само меню.
    const menuButton = document.querySelector(".menu-button");
    const siteMenu = document.querySelector("#site-menu");

    // Добавляем работу меню, если нужные элементы есть на странице.
    if (menuButton && siteMenu) {
        // Эта функция закрывает меню.
        function closeMenu() {
            menuButton.setAttribute("aria-expanded", "false");
            siteMenu.classList.remove("is-open");
        }

        // По нажатию кнопки открываем или закрываем меню.
        menuButton.addEventListener("click", function () {
            const menuIsOpen =
                menuButton.getAttribute("aria-expanded") === "true";

            menuButton.setAttribute("aria-expanded", String(!menuIsOpen));
            siteMenu.classList.toggle("is-open", !menuIsOpen);
        });

        // После перехода по ссылке закрываем меню.
        siteMenu.addEventListener("click", function (event) {
            if (event.target.closest("a")) {
                closeMenu();
            }
        });

        // Клавиша Escape закрывает открытое меню.
        document.addEventListener("keydown", function (event) {
            const menuIsOpen =
                menuButton.getAttribute("aria-expanded") === "true";

            if (event.key === "Escape" && menuIsOpen) {
                closeMenu();
                menuButton.focus();
            }
        });
    }
})();