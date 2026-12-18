let tasks = JSON.parse(localStorage.getItem("taskflow")) || [];

let currentFilter = "all";

let today = new Date();

document.getElementById("day").innerText =
    today.toLocaleDateString("en-US", {
        weekday: "long"
    });

document.getElementById("date").innerText =
    today.toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric"
    });

function openModal() {

    document.getElementById("modal")
        .classList.add("show");

    document.getElementById("taskInput")
        .focus();
}

function closeModal() {

    document.getElementById("modal")
        .classList.remove("show");

    document.getElementById("taskInput").value = "";
}

function addTask() {

    let input =
        document.getElementById("taskInput");

    let priority =
        document.getElementById("priorityInput");

    let name = input.value.trim();

    if (name === "") {

        alert("Please enter a task.");

        return;
    }

    let task = {

        id: Date.now(),

        name: name,

        priority: priority.value,

        completed: false,

        date: new Date().toLocaleDateString()

    };

    tasks.unshift(task);

    saveTasks();

    closeModal();

    displayTasks();
}

function displayTasks() {

    let taskList =
        document.getElementById("taskList");

    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(function(task) {

        if (currentFilter === "pending") {

            return task.completed === false;

        }

        if (currentFilter === "completed") {

            return task.completed === true;

        }

        return true;

    });

    if (filteredTasks.length === 0) {

        taskList.innerHTML = `
            <div class="empty">
                <div class="emptyIcon">✓</div>
                <h3>No tasks here</h3>
                <p>Add a new task to get started.</p>
            </div>
        `;

        updateStats();

        return;
    }

    filteredTasks.forEach(function(task) {

        let taskBox =
            document.createElement("div");

        taskBox.className = "taskBox";

        if (task.completed) {

            taskBox.classList.add("completed");

        }

        taskBox.innerHTML = `

            <input
                type="checkbox"
                class="taskCheck"
                ${task.completed ? "checked" : ""}
                onchange="toggleTask(${task.id})"
            >

            <div class="taskInfo">

                <div class="taskName">
                    ${task.name}
                </div>

                <div class="taskTime">
                    Added ${task.date}
                </div>

            </div>

            <span class="priority ${task.priority}">
                ${task.priority.toUpperCase()}
            </span>

            <div class="taskButtons">

                <button
                    class="btn"
                    onclick="editTask(${task.id})">
                    ✎
                </button>

                <button
                    class="btn"
                    onclick="deleteTask(${task.id})">
                    ×
                </button>

            </div>
        `;

        taskList.appendChild(taskBox);

    });

    updateStats();
}

function toggleTask(id) {

    let task = tasks.find(function(task) {

        return task.id === id;

    });

    if (task) {

        task.completed =
            !task.completed;

    }

    saveTasks();

    displayTasks();
}

function editTask(id) {

    let task = tasks.find(function(task) {

        return task.id === id;

    });

    if (!task) {

        return;

    }

    let newName =
        prompt("Edit task:", task.name);

    if (
        newName !== null &&
        newName.trim() !== ""
    ) {

        task.name =
            newName.trim();

        saveTasks();

        displayTasks();

    }
}

function deleteTask(id) {

    let answer =
        confirm("Delete this task?");

    if (!answer) {

        return;

    }

    tasks = tasks.filter(function(task) {

        return task.id !== id;

    });

    saveTasks();

    displayTasks();
}

function changeFilter(filter, button) {

    currentFilter = filter;

    document
        .querySelectorAll(".filter")
        .forEach(function(btn) {

            btn.classList.remove("active");

        });

    button.classList.add("active");

    displayTasks();
}

function clearCompleted() {

    tasks = tasks.filter(function(task) {

        return task.completed === false;

    });

    saveTasks();

    displayTasks();
}

function updateStats() {

    let total = tasks.length;

    let completed =
        tasks.filter(function(task) {

            return task.completed === true;

        }).length;

    let pending =
        total - completed;

    let percentage = 0;

    if (total > 0) {

        percentage =
            Math.round(
                (completed / total) * 100
            );

    }

    document.getElementById(
        "totalTasks"
    ).innerText = total;

    document.getElementById(
        "pendingTasks"
    ).innerText = pending;

    document.getElementById(
        "completedTasks"
    ).innerText = completed;

    document.getElementById(
        "progress"
    ).innerText =
        percentage + "%";

    document.getElementById(
        "progressText"
    ).innerText =
        percentage + "%";

    document.getElementById(
        "progressBar"
    ).style.width =
        percentage + "%";
}

function saveTasks() {

    localStorage.setItem(
        "taskflow",
        JSON.stringify(tasks)
    );
}

document
    .getElementById("taskInput")
    .addEventListener(
        "keydown",
        function(event) {

            if (event.key === "Enter") {

                addTask();

            }

        }
    );

displayTasks();