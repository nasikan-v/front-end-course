// портрет користувача
function userInfo() {
    const birthYear = prompt("Введіть ваш рік народження.");
    const city = prompt("У якому місті ви живете?");
    const sport = prompt("Який ваш улюблений вид спорту?");

    let message = "";

    if (birthYear === null) {
        message = message + "Шкода, що Ви не захотіли ввести свою дату народження.\n";
    } else {
        const age = 2026 - birthYear;
        message = message + "Твій вік: " + age + "\n";
    }

    if (city === null) {
        message = message + "Шкода, що Ви не захотіли ввести своє місто.\n";
    } else if (city === "Київ") {
        message = message + "Ти живеш у столиці України.\n";
    } else if (city === "Вашингтон") {
        message = message + "Ти живеш у столиці США.\n";
    } else if (city === "Лондон") {
        message = message + "Ти живеш у столиці Великої Британії.\n";
    } else {
        message = message + "Ти живеш у місті " + city + ".\n";
    }

    if (sport === null) {
        message = message + "Шкода, що Ви не захотіли ввести свій улюблений вид спорту.\n";
    } else if (sport === "Футбол") {
        message = message + "Круто! Хочеш стати Ліонелем Мессі?";
    } else if (sport === "Бокс") {
        message = message + "Круто! Хочеш стати Олександром Усиком?";
    } else if (sport === "Теніс") {
        message = message + "Круто! Хочеш стати Сереною Вільямс?";
    }

    alert(message);
}

userInfo();