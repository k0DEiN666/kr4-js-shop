(function () {
    "use strict";

    // Находим контейнер для информации о товаре.
    const productContainer = document.querySelector("#product-details");

    // Этот код нужен только на странице товара.
    if (productContainer) {
        const notFoundMessage = document.querySelector("#product-not-found");
        const specificationsSection = document.querySelector("#specifications-section");
        const specificationsBody = document.querySelector("#specifications-body");

        // Получаем номер товара из адреса, например product.html?id=2.
        const urlParameters = new URLSearchParams(window.location.search);
        const idFromUrl = urlParameters.get("id");

        let selectedProduct = null;

        // Если номер товара в адресе не указан, показываем первый товар.
        if (!idFromUrl) {
            selectedProduct = window.products[0];
        } else {
            const productId = Number(idFromUrl);

            selectedProduct = window.products.find(function (product) {
                return product.id === productId;
            });
        }

        // Если товар не найден, показываем сообщение.
        if (!selectedProduct) {
            productContainer.hidden = true;
            notFoundMessage.hidden = false;
        } else {
            // Создаём изображение товара.
            const figure = document.createElement("figure");
            figure.classList.add("product-photo");

            const image = document.createElement("img");
            image.src = selectedProduct.image;
            image.alt = "Изображение товара: " + selectedProduct.title;
            image.width = 600;
            image.height = 400;

            const caption = document.createElement("figcaption");
            caption.textContent = selectedProduct.title;

            figure.append(image, caption);

            // Создаём блок с названием и описанием.
            const information = document.createElement("section");
            information.classList.add("product-information");

            const title = document.createElement("h2");
            title.textContent = selectedProduct.title;

            const description = document.createElement("p");
            description.textContent = selectedProduct.description;

            const price = document.createElement("p");
            price.classList.add("product-price");
            price.textContent = "Цена: " + window.formatPrice(selectedProduct.price);

            const availability = document.createElement("p");

            if (selectedProduct.isAvailable) {
                availability.textContent = "Есть в наличии";
                availability.classList.add("availability", "available");
            } else {
                availability.textContent = "Нет в наличии";
                availability.classList.add("availability", "unavailable");
            }

            // Создаём кнопку добавления товара в корзину.
            const addButton = document.createElement("button");
            addButton.classList.add("button");
            addButton.type = "button";
            addButton.dataset.addToCart = String(selectedProduct.id);
            addButton.textContent = "Добавить в корзину";
            addButton.disabled = !selectedProduct.isAvailable;

            information.append(title, description, price, availability, addButton);
            productContainer.append(figure, information);

            // Заполняем таблицу характеристик.
            function addSpecification(titleText, valueText) {
                const row = document.createElement("tr");

                const heading = document.createElement("th");
                heading.scope = "row";
                heading.textContent = titleText;

                const value = document.createElement("td");
                value.textContent = valueText;

                row.append(heading, value);
                specificationsBody.append(row);
            }

            const categoryNames = {
                mouse: "Мыши",
                keyboard: "Клавиатуры",
                headphones: "Наушники",
                accessory: "Аксессуары"
            };

            addSpecification("Категория", categoryNames[selectedProduct.category]);
            addSpecification(
                "Наличие",
                selectedProduct.isAvailable ? "Есть в наличии" : "Нет в наличии"
            );
            addSpecification("Цена", window.formatPrice(selectedProduct.price));

            specificationsSection.hidden = false;
        }
    }
})();