// Написати функцію видалення масиву символів

const removeCharacters = (text, characters) => {
    let result = "";

    const textCharacters = text.split("");

    textCharacters.forEach((character) => {
        if (characters.includes(character) === false) {
            result += character;
        }
    });

    return result;
};

const text = prompt("Введіть рядок:");
const characters = prompt("Введіть символи, які потрібно видалити:");

if (text !== null && characters !== null) {
    const result = removeCharacters(text, characters);

    alert(result);
}