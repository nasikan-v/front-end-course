const todoForm = document.querySelector(".todo-form");
const taskInput = document.querySelector(".task-input");
const tasksList = document.querySelector(".tasks-list");
const emptyMessage = document.querySelector(".empty-message");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
    tasksList.textContent = "";

    tasks.forEach(function (task) {
        const taskItem = document.createElement("li");
        const checkbox = document.createElement("input");
        const taskText = document.createElement("span");
        const deleteButton = document.createElement("button");

        taskItem.classList.add("task");

        checkbox.type = "checkbox";
        checkbox.classList.add("task-checkbox");
        checkbox.checked = task.completed;
        checkbox.dataset.id = task.id;

        taskText.classList.add("task-text");
        taskText.textContent = task.text;

        deleteButton.classList.add("delete-button");
        deleteButton.textContent = "Delete";
        deleteButton.dataset.id = task.id;

        if (task.completed) {
            taskItem.classList.add("completed");
        }

        taskItem.append(checkbox, taskText, deleteButton);

        tasksList.append(taskItem);
    });

    if (tasks.length === 0) {
        emptyMessage.style.display = "block";
    } else {
        emptyMessage.style.display = "none";
    }
}

todoForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const taskText = taskInput.value;

    if (taskText === "") {
        return;
    }

    const newTask = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();
    renderTasks();

    taskInput.value = "";
});

tasksList.addEventListener("click", function (event) {
    if (event.target.classList.contains("delete-button")) {
        const taskId = Number(event.target.dataset.id);

        tasks = tasks.filter(function (task) {
            return task.id !== taskId;
        });

        saveTasks();
        renderTasks();
    }
});

tasksList.addEventListener("change", function (event) {
    if (event.target.classList.contains("task-checkbox")) {
        const taskId = Number(event.target.dataset.id);

        const currentTask = tasks.find(function (task) {
            return task.id === taskId;
        });

        currentTask.completed = event.target.checked;

        saveTasks();
        renderTasks();
    }
});

renderTasks();