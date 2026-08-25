// Отримання випадкового зображення

const randomImage = document.querySelector(".random-image");

const randomNumber = Math.floor(Math.random() * 9) + 1;

randomImage.src = `images/${randomNumber}.jpg`;
