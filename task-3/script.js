// Функція з циклом

const askForNumber = () => {
    let userInput;
    let number;

    for (let i = 0; i < 10; i++) {
        userInput = prompt("Введіть число більше 100:");

        number = Number(userInput);

        if (number > 100 || Number.isNaN(number)) {
            break;
        }
    }

    console.log(userInput);
};

askForNumber();