// Перехід на сторінку

let websiteLink;

const saveLinkButton = document.querySelector(".save-link-button");
const openLinkButton = document.querySelector(".open-link-button");

saveLinkButton.addEventListener("click", () => {
    websiteLink = prompt("Введіть посилання, яке хочете зберегти:");
});

openLinkButton.addEventListener("click", () => {
    if (websiteLink) {
        window.location.href = websiteLink;
    }
});