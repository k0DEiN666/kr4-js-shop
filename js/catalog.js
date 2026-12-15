(function () {
    "use strict";

    // Эта функция создаёт одну карточку товара через DOM.
    function createProductCard(product) {
        const card = document.createElement("article");
        card.classList.add("product-card");

        // Создаём изображение товара.
        const image = document.createElement("img");
        image.src = product.image;
        image.alt = "Изображение товара: " + product.title;
        image.width = 600;
        image.height = 400;
        image.loading = "lazy";

        // Создаём текст о наличии товара.
        const availability = document.createElement("p");
        availability.classList.add("availability");

        if (product.isAvailable) {
            availability.classList.add("available");
            availability.textContent = "Есть в наличии";
        } else {
            availability.classList.add("unavailable");
            availability.textContent = "Нет в наличии";
        }

        // Создаём заголовок товара.
        const title = document.createElement("h3");
        title.textContent = product.title;

        // Создаём описание товара.
        const description = document.createElement("p");
        description.textContent = product.description;

        // Создаём строку с ценой.
        const price = document.createElement("p");
        price.classList.add("product-price");
        price.textContent = window.formatPrice(product.price);

        // Создаём блок для кнопок.
        const buttons = document.createElement("div");
        buttons.classList.add("card-actions");

        // Создаём ссылку на страницу товара.
        const detailsLink = document.createElement("a");
        detailsLink.classList.add("button", "button-secondary");
        detailsLink.href = "product.html?id=" + product.id;
        detailsLink.textContent = "Подробнее";

        // Создаём кнопку добавления товара в корзину.
        const addButton = document.createElement("button");
        addButton.classList.add("button");
        addButton.type = "button";
        addButton.dataset.addToCart = String(product.id);
        addButton.textContent = "В корзину";

        // Если товара нет, кнопку нельзя нажать.
        if (!product.isAvailable) {
            addButton.disabled = true;
            addButton.textContent = "Нет в наличии";
        }

        // Добавляем готовые элементы в карточку.
        buttons.append(detailsLink, addButton);
        card.append(image, availability, title, description, price, buttons);

        return card;
    }

    // Если на странице есть блок популярных товаров, добавляем туда первые три товара.
    const featuredContainer = document.querySelector("#featured-products");

    if (featuredContainer && window.products) {
        featuredContainer.textContent = "";

        const featuredProducts = window.products.slice(0, 3);

        featuredProducts.forEach(function (product) {
            featuredContainer.append(createProductCard(product));
        });
    }

    // Находим элементы управления каталогом.
    const catalogControls = document.querySelector("#catalog-controls");
    const productList = document.querySelector("#product-list");

    // Код фильтра запускается только на странице каталога.
    if (catalogControls && productList) {
        const searchField = document.querySelector("#product-search");
        const categoryField = document.querySelector("#category-filter");
        const sortField = document.querySelector("#product-sort");
        const productCount = document.querySelector("#product-count");
        const emptyState = document.querySelector("#catalog-empty");
        const resetButton = document.querySelector("#reset-catalog");

        // Эта функция ищет, фильтрует и сортирует товары.
        function getVisibleProducts() {
            // Копируем массив, чтобы не изменять исходные данные.
            let result = window.products.slice();

            const searchText = searchField.value.trim().toLowerCase();
            const selectedCategory = categoryField.value;
            const selectedSort = sortField.value;

            // Оставляем товары, в названии которых есть поисковый текст.
            result = result.filter(function (product) {
                return product.title.toLowerCase().includes(searchText);
            });

            // Если выбрана категория, оставляем только её товары.
            if (selectedCategory !== "all") {
                result = result.filter(function (product) {
                    return product.category === selectedCategory;
                });
            }

            // Сортируем копию списка в выбранном порядке.
            if (selectedSort === "price-up") {
                result.sort(function (first, second) {
                    return first.price - second.price;
                });
            }

            if (selectedSort === "price-down") {
                result.sort(function (first, second) {
                    return second.price - first.price;
                });
            }

            if (selectedSort === "title") {
                result.sort(function (first, second) {
                    return first.title.localeCompare(second.title, "ru");
                });
            }

            return result;
        }

        // Эта функция обновляет карточки и счётчик найденных товаров.
        function renderCatalog() {
            const visibleProducts = getVisibleProducts();

            // Очищаем старые карточки перед созданием новых.
            productList.textContent = "";

            // Создаём новую карточку для каждого найденного товара.
            visibleProducts.forEach(function (product) {
                productList.append(createProductCard(product));
            });

            // Показываем количество найденных товаров.
            productCount.textContent = "Найдено товаров: " + visibleProducts.length;

            // Показываем сообщение, если подходящих товаров нет.
            emptyState.hidden = visibleProducts.length !== 0;
            emptyState.classList.toggle("is-empty", visibleProducts.length === 0);
            productList.hidden = visibleProducts.length === 0;
        }

        // Поиск обновляется при вводе текста.
        searchField.addEventListener("input", renderCatalog);

        // Фильтр и сортировка обновляются при изменении значения.
        categoryField.addEventListener("change", renderCatalog);
        sortField.addEventListener("change", renderCatalog);

        // После сброса формы заново показываем все товары.
        catalogControls.addEventListener("reset", function () {
            window.setTimeout(renderCatalog, 0);
        });

        // Кнопка из пустого состояния тоже сбрасывает каталог.
        if (resetButton) {
            resetButton.addEventListener("click", function () {
                catalogControls.reset();
                renderCatalog();
            });
        }

        // При открытии каталога сразу показываем все товары.
        renderCatalog();
    }
})();