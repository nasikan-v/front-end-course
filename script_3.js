// Книга контактів

const contactBook = {
    contacts: [
        {
            name: "Ірина",
            phone: "+380501112233",
            email: "iryna@gmail.com"
        },
        {
            name: "Максим",
            phone: "+380671234567",
            email: "maksym@gmail.com"
        },
        {
            name: "Олена",
            phone: "+380931112244",
            email: "olena@gmail.com"
        }
    ],

    searchContact(name) {
        for (let contact of contactBook.contacts) {
            if (contact.name === name) {
                return contact;
            }
        }

        return "Контакт не знайдено";
    },

    addContact(name, phone, email) {
        contactBook.contacts.push({
            name: name,
            phone: phone,
            email: email
        });
    }
};

console.log(contactBook.searchContact("Ірина"));

contactBook.addContact("Іван", "+123456789", "ivan@gmail.com");

console.log(contactBook.contacts);