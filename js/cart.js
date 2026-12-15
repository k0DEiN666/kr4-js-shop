(function () {
    "use strict";

    // В этом ключе корзина будет храниться в localStorage.
    const storageKey = "kr4-shop-cart";

    // Эта функция читает корзину из браузера.
    function readCart() {
        try {
            const savedCart = localStorage.getItem(storageKey);

            if (!savedCart) {
                return [];
            }

            const parsedCart = JSON.parse(savedCart);

            if (!Array.isArray(parsedCart)) {
                return [];
            }

            // Оставляем только строки с корректными id и количеством.
            const cleanCart = [];

            parsedCart.forEach(function (item) {
                if (
                    item &&
                    Number.isInteger(Number(item.id)) &&
                    Number(item.quantity) > 0
                ) {
                    cleanCart.push({
                        id: Number(item.id),
                        quantity: Number(item.quantity)
                    });
                }
            });

            return cleanCart;
        } catch (error) {
            // Если данные не прочитались, считаем корзину пустой.
            return [];
        }
    }

    // Эта функция показывает сообщение на странице, если такой блок есть.
    function showCartMessage(messageText) {
        const message = document.querySelector("#cart-message");

        if (message) {
            message.textContent = messageText;
            message.classList.add("message-success");
        }
    }

    // Эта функция сохраняет корзину и обновляет страницу.
    function saveCart(cart) {
        try {
            localStorage.setItem(storageKey, JSON.stringify(cart));
        } catch (error) {
            showCartMessage("Браузер не смог сохранить корзину.");
        }

        updateCartCount();
        renderCart();
    }

    // Ищем товар по его номеру.
    function findProduct(productId) {
        return window.products.find(function (product) {
            return product.id === productId;
        });
    }

    // Обновляем число товаров в навигации.
    function updateCartCount() {
        const cart = readCart();

        const totalCount = cart.reduce(function (sum, item) {
            return sum + item.quantity;
        }, 0);

        const countElements = document.querySelectorAll(".cart-count");

        countElements.forEach(function (element) {
            element.textContent = String(totalCount);
        });
    }

    // Создаём кнопку изменения корзины.
    function createCartButton(buttonText, action, product) {
        const button = document.createElement("button");

        button.classList.add("button", "small-button");
        button.type = "button";
        button.dataset.cartAction = action;
        button.dataset.productId = String(product.id);
        button.textContent = buttonText;

        // Добавляем подпись, которую смогут прочитать экранные дикторы.
        if (action === "increase") {
            button.setAttribute("aria-label", "Добавить ещё " + product.title);
        }

        if (action === "decrease") {
            button.setAttribute("aria-label", "Уменьшить количество " + product.title);
        }

        if (action === "remove") {
            button.setAttribute("aria-label", "Удалить " + product.title);
        }

        return button;
    }

    // Перерисовываем корзину на странице cart.html.
    function renderCart() {
        const cartContainer = document.querySelector("#cart-items");

        // На других страницах контейнера корзины нет, и это нормально.
        if (!cartContainer) {
            return;
        }

        const emptyMessage = document.querySelector("#cart-empty");
        const totalElement = document.querySelector("#cart-total");
        const clearButton = document.querySelector("[data-clear-cart]");

        const savedCart = readCart();
        const validCart = [];

        // Убираем товары, которых больше нет в массиве товаров.
        savedCart.forEach(function (item) {
            if (findProduct(item.id)) {
                validCart.push(item);
            }
        });

        // Удаляем старые строки перед новым выводом.
        cartContainer.textContent = "";

        // Скрываем или показываем сообщение о пустой корзине.
        if (emptyMessage) {
            emptyMessage.hidden = validCart.length !== 0;
        }

        cartContainer.hidden = validCart.length === 0;

        if (clearButton) {
            clearButton.hidden = validCart.length === 0;
        }

        // Считаем общую сумму через reduce.
        const totalPrice = validCart.reduce(function (sum, item) {
            const product = findProduct(item.id);

            if (!product) {
                return sum;
            }

            return sum + product.price * item.quantity;
        }, 0);

        if (totalElement) {
            totalElement.textContent = window.formatPrice(totalPrice);
        }

        // Создаём отдельную строку для каждого товара в корзине.
        validCart.forEach(function (item) {
            const product = findProduct(item.id);

            if (!product) {
                return;
            }

            const row = document.createElement("article");
            row.classList.add("cart-row");

            const title = document.createElement("h2");
            title.textContent = product.title;

            const price = document.createElement("p");
            price.textContent = "Цена: " + window.formatPrice(product.price);

            const quantity = document.createElement("p");
            quantity.textContent = "Количество: " + item.quantity;

            const lineTotal = document.createElement("p");
            lineTotal.textContent =
                "Стоимость: " + window.formatPrice(product.price * item.quantity);

            const buttons = document.createElement("div");
            buttons.classList.add("cart-actions");

            const decreaseButton = createCartButton("−", "decrease", product);
            const increaseButton = createCartButton("+", "increase", product);
            const removeButton = createCartButton("Удалить", "remove", product);

            buttons.append(decreaseButton, increaseButton, removeButton);
            row.append(title, price, quantity, lineTotal, buttons);
            cartContainer.append(row);
        });
    }

    // Добавляем один товар в корзину.
    function addProduct(productId) {
        const product = findProduct(productId);

        if (!product) {
            return;
        }

        if (!product.isAvailable) {
            showCartMessage("Этот товар сейчас недоступен.");
            return;
        }

        const cart = readCart();

        const existingItem = cart.find(function (item) {
            return item.id === productId;
        });

        if (existingItem) {
            existingItem.quantity = existingItem.quantity + 1;
        } else {
            cart.push({
                id: productId,
                quantity: 1
            });
        }

        saveCart(cart);
        showCartMessage(product.title + " добавлен в корзину.");
    }

    // Меняем количество товара или удаляем его.
    function changeCartItem(productId, action) {
        let cart = readCart();

        if (action === "remove") {
            cart = cart.filter(function (item) {
                return item.id !== productId;
            });
        } else {
            const item = cart.find(function (cartItem) {
                return cartItem.id === productId;
            });

            if (item && action === "increase") {
                item.quantity = item.quantity + 1;
            }

            if (item && action === "decrease") {
                item.quantity = item.quantity - 1;
            }

            // Строки с нулевым количеством удаляются.
            cart = cart.filter(function (cartItem) {
                return cartItem.quantity > 0;
            });
        }

        saveCart(cart);
        showCartMessage("Корзина обновлена.");
    }

    // Один обработчик работает и для обычных, и для созданных JavaScript кнопок.
    document.addEventListener("click", function (event) {
        const clickedElement = event.target;

        if (!clickedElement.closest) {
            return;
        }

        const addButton = clickedElement.closest("[data-add-to-cart]");

        if (addButton) {
            const productId = Number(addButton.dataset.addToCart);
            addProduct(productId);
            return;
        }

        const cartActionButton = clickedElement.closest("[data-cart-action]");

        if (cartActionButton) {
            const productId = Number(cartActionButton.dataset.productId);
            const action = cartActionButton.dataset.cartAction;

            changeCartItem(productId, action);
            return;
        }

        const clearButton = clickedElement.closest("[data-clear-cart]");

        if (clearButton) {
            saveCart([]);
            showCartMessage("Корзина очищена.");
        }
    });

    // Сразу обновляем количество и содержимое корзины при загрузке страницы.
    updateCartCount();
    renderCart();
})();