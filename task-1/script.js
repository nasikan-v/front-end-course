// Таблиця піфагора

const tableContainer = document.querySelector(".table-container");

const table = document.createElement("table");

for (let row = 1; row <= 10; row++) {
    const tableRow = document.createElement("tr");

    for (let column = 1; column <= 10; column++) {
        const tableCell = document.createElement("td");

        tableCell.textContent = row * column;

        tableRow.append(tableCell);
    }

    table.append(tableRow);
}

tableContainer.append(table);