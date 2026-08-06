// TODO лист

const tasksList = document.querySelector(".tasks-list");
const taskInput = document.querySelector(".task-input");
const addButton = document.querySelector(".add-button");

tasksList.addEventListener("click", (event) => {
    if (event.target.classList.contains("delete-button")) {
        event.target.parentElement.remove();
    }
});

addButton.addEventListener("click", () => {
    if (taskInput.value !== "") {
        const newTask = document.createElement("li");
        newTask.textContent = taskInput.value;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Видалити";
        deleteButton.classList.add("delete-button");

        newTask.append(deleteButton);
        tasksList.append(newTask);

        taskInput.value = "";
    }
});

