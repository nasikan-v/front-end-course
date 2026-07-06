// просте число чи ні

const userNumber = prompt("Введіть ціле число:");

if (userNumber === null) {
    alert("Шкода, що ви не захотіли ввести число.");
} else {
    const number = Number(userNumber);

    let isPrime = true;

    if (number <= 1) {
        isPrime = false;
    } else {
        for (let i = 2; i < number; i++) {
            // % - оператор ділення по модулю, який повертає залишок від ділення. будемо перевіряти, чи ділиться число націло на будь-яке число від 2 до самого числа невключно. якщо так, то воно не просте.
            if (number % i === 0) {
                isPrime = false;
                break;
            }
        }
    }

    if (isPrime) {
        alert(number + " — просте число.");
    } else {
        alert(number + " — не просте число.");
    }
}