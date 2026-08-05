// Добуток через карування

const multiply = (firstValue) => {
    return (secondValue) => {
        return firstValue * secondValue;
    };
};

const result = multiply(5)(2);

console.log(result);