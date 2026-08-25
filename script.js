// Валідація з RegEx

const form = document.getElementById("contact-form");

const nameInput = document.getElementById("name");
const messageInput = document.getElementById("message");
const phoneInput = document.getElementById("phone");
const emailInput = document.getElementById("email");

const nameError = document.getElementById("name-error");
const messageError = document.getElementById("message-error");
const phoneError = document.getElementById("phone-error");
const emailError = document.getElementById("email-error");

const nameRegex = /^[a-zA-Zа-яА-ЯіІїЇєЄґҐ' -]+$/;
const messageRegex = /^.{5,}$/s;
const phoneRegex = /^\+380\d{9}$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


function showError(input, errorElement, message) {
    errorElement.textContent = message;
    input.classList.add("is-invalid");
}


function clearError(input, errorElement) {
    errorElement.textContent = "";
    input.classList.remove("is-invalid");
}


function clearErrorOnInput(input, errorElement) {
    input.addEventListener("input", function () {
        clearError(input, errorElement);
    });
}


clearErrorOnInput(nameInput, nameError);
clearErrorOnInput(messageInput, messageError);
clearErrorOnInput(phoneInput, phoneError);
clearErrorOnInput(emailInput, emailError);


form.addEventListener("submit", function (event) {
    event.preventDefault();

    let isValid = true;

    clearError(nameInput, nameError);
    clearError(messageInput, messageError);
    clearError(phoneInput, phoneError);
    clearError(emailInput, emailError);


    if (!nameRegex.test(nameInput.value)) {
        showError(
            nameInput,
            nameError,
            "Please enter your name"
        );

        isValid = false;
    }


    if (!messageRegex.test(messageInput.value)) {
        showError(
            messageInput,
            messageError,
            "Message must contain at least 5 characters"
        );

        isValid = false;
    }


    if (!phoneRegex.test(phoneInput.value)) {
        showError(
            phoneInput,
            phoneError,
            "Enter a phone number in the format +380XXXXXXXXX"
        );

        isValid = false;
    }


    if (!emailRegex.test(emailInput.value)) {
        showError(
            emailInput,
            emailError,
            "Please enter a valid email"
        );

        isValid = false;
    }


    if (isValid) {
        const formData = {
            name: nameInput.value,
            message: messageInput.value,
            phone: phoneInput.value,
            email: emailInput.value,
        };

        console.log(formData);
    }
});