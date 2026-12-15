(function () {
    "use strict";

    // Находим формы, которым нужна проверка.
    const forms = document.querySelectorAll(".js-validate-form");

    forms.forEach(function (form) {
        const status = form.querySelector(".form-status");

        // Убираем ошибку у поля, когда пользователь начал его исправлять.
        function clearFieldError(field) {
            field.classList.remove("input-error");
            field.removeAttribute("aria-invalid");

            const fieldContainer = field.closest(".form-field");

            if (fieldContainer) {
                const errorText = fieldContainer.querySelector(".field-error");

                if (errorText) {
                    errorText.textContent = "";
                }
            }
        }

        // Показываем ошибку рядом с конкретным полем.
        function showFieldError(field, message) {
            field.classList.add("input-error");
            field.setAttribute("aria-invalid", "true");

            const fieldContainer = field.closest(".form-field");

            if (fieldContainer) {
                const errorText = fieldContainer.querySelector(".field-error");

                if (errorText) {
                    errorText.textContent = message;
                }
            }
        }

        // Очищаем ошибку, когда пользователь меняет поле.
        form.addEventListener("input", function (event) {
            if (event.target.matches("input, select, textarea")) {
                clearFieldError(event.target);
            }
        });

        // Для списка и чекбокса также слушаем изменение значения.
        form.addEventListener("change", function (event) {
            if (event.target.matches("input, select, textarea")) {
                clearFieldError(event.target);
            }
        });

        // Проверяем форму перед отправкой.
        form.addEventListener("submit", function (event) {
            event.preventDefault();

            let hasErrors = false;
            let firstErrorField = null;

            // Сначала убираем старые сообщения об ошибках.
            const allFields = form.querySelectorAll("input, select, textarea");

            allFields.forEach(function (field) {
                clearFieldError(field);
            });

            if (status) {
                status.textContent = "";
                status.classList.remove("message-error", "message-success");
            }

            // Находим поля по атрибуту name.
            const nameField = form.querySelector('[name="name"]');
            const emailField = form.querySelector('[name="email"]');
            const phoneField = form.querySelector('[name="phone"]');
            const productField = form.querySelector('[name="product"]');
            const messageField = form.querySelector('[name="message"]');
            const agreementField = form.querySelector('[name="agreement"]');

            // Эта функция сохраняет первое поле с ошибкой.
            function addError(field, message) {
                if (!field) {
                    return;
                }

                showFieldError(field, message);
                hasErrors = true;

                if (!firstErrorField) {
                    firstErrorField = field;
                }
            }

            // Проверяем имя.
            if (nameField && nameField.value.trim() === "") {
                addError(nameField, "Введите имя.");
            }

            // Проверяем адрес электронной почты.
            if (emailField) {
                const emailValue = emailField.value.trim();
                const emailIsCorrect = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue);

                if (!emailIsCorrect) {
                    addError(emailField, "Введите корректный e-mail.");
                }
            }

            // Проверяем телефон по количеству цифр.
            if (phoneField) {
                const phoneDigits = phoneField.value.replace(/\D/g, "");

                if (phoneDigits.length < 10) {
                    addError(phoneField, "Введите телефон минимум с 10 цифрами.");
                }
            }

            // Проверяем выбранный товар в форме заказа.
            if (productField && productField.value === "") {
                addError(productField, "Выберите товар или тему заявки.");
            }

            // Проверяем текст сообщения на странице контактов.
            if (messageField && messageField.value.trim() === "") {
                addError(messageField, "Введите сообщение.");
            }

            // Проверяем согласие на обработку данных.
            if (agreementField && !agreementField.checked) {
                addError(agreementField, "Необходимо подтвердить согласие.");
            }

            // Если есть ошибки, не показываем сообщение об успехе.
            if (hasErrors) {
                if (status) {
                    status.textContent = "Проверьте поля формы и исправьте ошибки.";
                    status.classList.add("message-error");
                }

                if (firstErrorField) {
                    firstErrorField.focus();
                }

                return;
            }

            // Сообщаем об успешной проверке без использования alert().
            if (status) {
                status.textContent =
                    "Заявка подготовлена. В учебной версии данные на сервер не отправляются.";
                status.classList.add("message-success");
            }

            // После успешной проверки очищаем введённые значения.
            form.reset();
        });
    });
})();