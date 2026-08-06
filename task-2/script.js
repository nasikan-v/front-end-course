// Використання подій

const buttonsContainer = document.querySelector(".buttons-container");

buttonsContainer.addEventListener("click", (event) => {
    if (event.target.tagName === "BUTTON") {
        alert("Клікнуто на кнопку: " + event.target.textContent);
    }
});