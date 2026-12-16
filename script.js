
// SELECT HTML ELEMENTS

const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");

const progressBar = document.getElementById("progress-bar");
const progressText = document.getElementById("progress-text");

const taskCount = document.getElementById("task-count");
const clearCompletedButton = document.getElementById("clear-completed");


// LOAD SAVED TASKS

let tasks = [];

try {
    tasks = JSON.parse(localStorage.getItem("timeMattersTasks")) || [];

    if (!Array.isArray(tasks)) {
        tasks = [];
    }
} catch (error) {
    tasks = [];
}


// SAVE TASKS TO LOCAL STORAGE

function saveTasks() {
    localStorage.setItem("timeMattersTasks", JSON.stringify(tasks));
}


// DISPLAY TASKS

function displayTasks() {

    taskList.innerHTML = "";

    if (tasks.length === 0) {
        taskList.innerHTML = `
            <p class="empty-message">
                Your task list is empty. Add your first task above!
            </p>
        `;

        updateProgress();
        return;
    }

    tasks.forEach((task) => {

        const taskElement = document.createElement("div");

        taskElement.className = "task-item";

        if (task.completed) {
            taskElement.classList.add("completed");
        }

        // LEFT SIDE OF TASK

        const taskLeft = document.createElement("div");
        taskLeft.className = "task-left";

        // CHECKBOX

        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", () => {
            toggleTask(task.id);
        });

        // TASK NAME

        const taskName = document.createElement("span");

        taskName.className = "task-name";
        taskName.textContent = task.name;

        // DELETE BUTTON

        const deleteButton = document.createElement("button");

        deleteButton.className = "delete-button";
        deleteButton.textContent = "Delete";
        deleteButton.type = "button";

        deleteButton.addEventListener("click", () => {
            deleteTask(task.id);
        });

        taskLeft.appendChild(checkbox);
        taskLeft.appendChild(taskName);

        taskElement.appendChild(taskLeft);
        taskElement.appendChild(deleteButton);

        taskList.appendChild(taskElement);

    });

    updateProgress();
}


// ADD A NEW TASK

taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const taskName = taskInput.value.trim();

    if (taskName === "") {
        return;
    }

    const newTask = {
        id: Date.now() + Math.random(),
        name: taskName,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();
    displayTasks();

    taskInput.value = "";
    taskInput.focus();

});


// COMPLETE OR UNCOMPLETE A TASK

function toggleTask(id) {

    tasks = tasks.map((task) => {

        if (task.id === id) {
            return {
                ...task,
                completed: !task.completed
            };
        }

        return task;

    });

    saveTasks();
    displayTasks();

}


// DELETE A TASK

function deleteTask(id) {

    tasks = tasks.filter((task) => task.id !== id);

    saveTasks();
    displayTasks();

}


// UPDATE PROGRESS BAR

function updateProgress() {

    const totalTasks = tasks.length;

    const completedTasks = tasks.filter(
        task => task.completed
    ).length;

    const remainingTasks = totalTasks - completedTasks;

    let percentage = 0;

    if (totalTasks > 0) {
        percentage = Math.round(
            (completedTasks / totalTasks) * 100
        );
    }

    progressBar.style.width = percentage + "%";

    progressText.textContent = percentage + "% Complete";

    taskCount.textContent =
        remainingTasks + (
            remainingTasks === 1
                ? " task remaining"
                : " tasks remaining"
        );

}


// CLEAR COMPLETED TASKS

clearCompletedButton.addEventListener("click", function() {

    tasks = tasks.filter(task => !task.completed);

    saveTasks();
    displayTasks();

});


// INITIALIZE WEBSITE

displayTasks();
