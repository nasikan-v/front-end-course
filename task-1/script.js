// Клас "Калькулятор" (+ я залишила запис історії обчислень із заняття)

class Calculator {
    constructor() {
        this.history = [];
    }

    add(firstNumber, secondNumber) {
        const result = firstNumber + secondNumber;

        const calculation = {
            name: "add",
            firstNumber,
            secondNumber,
            result,
        };

        this.history.push(calculation);

        return result;
    }

    subtract(firstNumber, secondNumber) {
        const result = firstNumber - secondNumber;

        const calculation = {
            name: "subtract",
            firstNumber,
            secondNumber,
            result,
        };

        this.history.push(calculation);

        return result;
    }

    multiply(firstNumber, secondNumber) {
        const result = firstNumber * secondNumber;

        const calculation = {
            name: "multiply",
            firstNumber,
            secondNumber,
            result,
        };

        this.history.push(calculation);

        return result;
    }

    divide(firstNumber, secondNumber) {
        const result = firstNumber / secondNumber;

        const calculation = {
            name: "divide",
            firstNumber,
            secondNumber,
            result,
        };

        this.history.push(calculation);

        return result;
    }

    showHistory() {
        console.log(this.history);
    }
}

const calc = new Calculator();

console.log(calc.add(5, 3));
console.log(calc.subtract(10, 4));
console.log(calc.multiply(3, 6));
console.log(calc.divide(8, 2));

calc.showHistory();
