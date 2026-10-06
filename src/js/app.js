import $ from "jquery";
import { Modal } from "bootstrap";

import "../scss/main.scss";

const $todoForm = $(".todo-form");
const $taskInput = $(".task-input");
const $tasksList = $(".tasks-list");
const $emptyMessage = $(".empty-message");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskModal = new Modal(
    document.getElementById("taskModal")
);


function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


function renderTasks() {
    $tasksList.empty();

    tasks.forEach(function (task) {
        const $taskItem = $("<li>", {
            class: "task"
        });

        const $checkbox = $("<input>", {
            type: "checkbox",
            class: "task-checkbox"
        });

        const $taskText = $("<span>", {
            class: "task-text",
            text: task.text
        });

        const $deleteButton = $("<button>", {
            class: "delete-button",
            text: "Delete"
        });

        $checkbox.prop("checked", task.completed);

        $checkbox.attr("data-id", task.id);
        $taskText.attr("data-id", task.id);
        $deleteButton.attr("data-id", task.id);

        if (task.completed) {
            $taskItem.addClass("completed");
        }

        $taskItem.append(
            $checkbox,
            $taskText,
            $deleteButton
        );

        $tasksList.append($taskItem);
    });

    if (tasks.length === 0) {
        $emptyMessage.show();
    } else {
        $emptyMessage.hide();
    }
}


$todoForm.on("submit", function (event) {
    event.preventDefault();

    const taskText = $taskInput.val();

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

    $taskInput.val("");
});


$tasksList.on("click", ".delete-button", function () {
    const taskId = Number($(this).attr("data-id"));

    tasks = tasks.filter(function (task) {
        return task.id !== taskId;
    });

    saveTasks();
    renderTasks();
});


$tasksList.on("change", ".task-checkbox", function () {
    const taskId = Number($(this).attr("data-id"));

    const currentTask = tasks.find(function (task) {
        return task.id === taskId;
    });

    currentTask.completed = $(this).prop("checked");

    saveTasks();
    renderTasks();
});


$tasksList.on("click", ".task-text", function () {
    const taskId = Number($(this).attr("data-id"));

    const currentTask = tasks.find(function (task) {
        return task.id === taskId;
    });

    $(".modal-task-text").text(currentTask.text);

    taskModal.show();
});


renderTasks();