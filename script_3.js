// пошук потрібних чисел

const n = prompt("Введіть ціле число:");

if (n === null) {
    alert("Шкода, що ви не захотіли ввести число.");
} else {
    const number = Number(n);

    let result = "";

    for (let i = 1; i <= 100; i++) {
        if (i * i <= number) {
            result += i + " ";
        }
    }

    alert(result);
}