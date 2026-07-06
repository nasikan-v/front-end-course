// розрахунок валюти

const rate = 26;

for (let dollar = 10; dollar <= 100; dollar += 10) {
    const uah = dollar * rate;
    console.log(`${dollar} доларів = ${uah} гривень`);
}