// Картка користувача

const user = {
    name: prompt("Введіть ваше ім'я"),
    age: prompt("Введіть ваш вік"),
    location: prompt("Введіть ваше місце проживання"),

    showInfo() {
        alert(
            "Ім'я: " + user.name +
            "\nВік: " + user.age +
            "\nМісце проживання: " + user.location
        );
    }
};

user.showInfo();