(function () {
    "use strict";

    // Этот массив хранит товары магазина.
    // У всех товаров одинаковые основные свойства.
    window.products = [
        {
            id: 1,
            title: "Мышь проводная",
            category: "mouse",
            price: 850,
            isAvailable: true,
            description: "Проводная компьютерная мышь с USB-подключением.",
            image: "images/mouse-480.svg"
        },
        {
            id: 2,
            title: "Мышь беспроводная",
            category: "mouse",
            price: 1450,
            isAvailable: true,
            description: "Беспроводная мышь для домашнего компьютера.",
            image: "images/mouse-480.svg"
        },
        {
            id: 3,
            title: "Клавиатура USB",
            category: "keyboard",
            price: 1500,
            isAvailable: true,
            description: "Обычная клавиатура с USB-подключением.",
            image: "images/keyboard.svg"
        },
        {
            id: 4,
            title: "Клавиатура компактная",
            category: "keyboard",
            price: 2200,
            isAvailable: false,
            description: "Компактная клавиатура для рабочего стола.",
            image: "images/keyboard.svg"
        },
        {
            id: 5,
            title: "Наушники проводные",
            category: "headphones",
            price: 2200,
            isAvailable: true,
            description: "Проводные наушники для компьютера.",
            image: "images/headphones.svg"
        },
        {
            id: 6,
            title: "Наушники с микрофоном",
            category: "headphones",
            price: 3100,
            isAvailable: true,
            description: "Наушники с микрофоном для звонков.",
            image: "images/headphones.svg"
        },
        {
            id: 7,
            title: "USB-хаб",
            category: "accessory",
            price: 700,
            isAvailable: true,
            description: "Переходник с несколькими USB-разъёмами.",
            image: "images/usb-hub.svg"
        },
        {
            id: 8,
            title: "Кабель USB",
            category: "accessory",
            price: 300,
            isAvailable: true,
            description: "Обычный кабель для подключения устройств.",
            image: "images/usb-hub.svg"
        },
        {
            id: 9,
            title: "Коврик для мыши",
            category: "accessory",
            price: 450,
            isAvailable: true,
            description: "Простой коврик для компьютерной мыши.",
            image: "images/mouse-480.svg"
        },
        {
            id: 10,
            title: "Веб-камера USB",
            category: "accessory",
            price: 3500,
            isAvailable: true,
            description: "Камера для видеозвонков через компьютер.",
            image: "images/usb-hub.svg"
        }
    ];

    // Эта функция превращает число в цену с рублями.
    window.formatPrice = function (price) {
        return Number(price).toLocaleString("ru-RU") + " ₽";
    };
})();