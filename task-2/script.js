// Кнопка зміни кольору

const text = document.querySelector(".text");
const colorButton = document.querySelector(".color-button");

colorButton.addEventListener("click", function () {
    text.classList.toggle("changed-color");
});