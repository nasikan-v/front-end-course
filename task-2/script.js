// Визначення середнього арифметичного

const items = [10, "jrbghrhebg", true, 20, null, 30];

const getAverage = (array) => {
    let sum = 0;
    let numberCount = 0;

    array.forEach((item) => {
        if (typeof item === "number") {
            sum += item;
            numberCount++;
        }
    });

    return sum / numberCount;
};

console.log(getAverage(items));