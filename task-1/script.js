// Замикання

const createAccumulator = () => {
    let total = 0;

    const add = (number) => {
        total += number;

        return total;
    };

    return add;
};

const sum = createAccumulator();

console.log(sum(4));
console.log(sum(6));
console.log(sum(10));
console.log(sum(7));