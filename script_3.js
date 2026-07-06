// перевірка числа
const number = prompt("Введіть тризначне число:");

if (number === null) {
    alert("Шкода, що Ви не захотіли ввести число.");
} else {
    const firstDigit = number[0];
    const secondDigit = number[1];
    const thirdDigit = number[2];

    const allDigitsSame =
        firstDigit === secondDigit && secondDigit === thirdDigit;

    const hasSameDigits =
        firstDigit === secondDigit ||
        firstDigit === thirdDigit ||
        secondDigit === thirdDigit;

    console.log("Чи всі цифри однакові? " + allDigitsSame);
    console.log("Чи є серед цифр однакові? " + hasSameDigits);
}