/*
Week of October 26.
Name: Aryann Buddoo
ID#: 2111004
Class: Monday, 6:00pm to 8:00pm
Lab Activity: Interactive Task Manager (To-Do List)
Web Programming — Course Lab Assignment
Due: Week of Nov. 2nd, 2026
Objective
Build a persistent, interactive **Task Manager Web Application** using semantic **HTML5**,
modern **CSS3**, and **Vanilla JavaScript**. You will practice capturing user interactions 
via **Events and Event Handlers**, organizing application logic with **Functions**, and 
managing client-side data persistence using **JSON** and **localStorage**.*/

/* Global array to store tasks */
let myTask = [];

// DOM elements
const taskForm = document.getElementById("task-form");
const taskList = document.getElementById("task-list");
const taskTitle = document.getElementById("task-title");
const taskPriority = document.getElementById("task-priority");
const searchBar = document.getElementById("search-bar");
const completedCheckbox = document.getElementById("task-completed");

// Save tasks in local storage
function saveTasks() {
    localStorage.setItem("myTask", JSON.stringify(myTask));
}

// Load saved tasks when the page opens
function loadTasks() {
    const savedTasks = localStorage.getItem("myTask");

    if (savedTasks) {
        myTask = JSON.parse(savedTasks);
    } else {
        myTask = [];
    }

    renderTasks(myTask);
}

// Display tasks on the page
function renderTasks(taskToDisplay) {
    taskList.innerHTML = "";

    if (taskToDisplay.length === 0) {
        taskList.innerHTML = "<p>No tasks yet. Add a task to get started!</p>";
        return;
    }

    taskToDisplay.forEach(function(task) {
        const card = document.createElement("div");
        card.classList.add("task-item");
        card.classList.add(task.priority.toLowerCase());

        if (task.isCompleted) {
            card.classList.add("completed");
        }

        card.innerHTML = `
            <div>
                <h3>${task.title}</h3>
                <p><strong>Priority:</strong> ${task.priority}</p>
                <p><strong>Status:</strong>
                    ${task.isCompleted ? "Completed" : "Not Completed"}
                </p>
            </div>

            <div class="task-actions">
                <button class="toggle-btn" data-id="${task.id}">
                    ${task.isCompleted ? "Undo" : "Complete"}
                </button>

                <button class="delete-btn" data-id="${task.id}">
                    Delete
                </button>
            </div>
        `;

        taskList.appendChild(card);
    });
}

// Add a new task
taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const title = taskTitle.value.trim();
    const priority = taskPriority.value;

    if (title === "") {
        alert("Please enter a task description.");
        return;
    }

    const newTask = {
        id: Date.now(),
        title: title,
        priority: priority,
        isCompleted: completedCheckbox
            ? completedCheckbox.checked
            : false
    };

    myTask.push(newTask);

    saveTasks();
    renderTasks(myTask);

    taskForm.reset();
});

// Complete or delete a task
taskList.addEventListener("click", function(event) {
    const taskId = Number(event.target.dataset.id);

    // Toggle task status
    if (event.target.classList.contains("toggle-btn")) {
        myTask = myTask.map(function(task) {
            if (task.id === taskId) {
                task.isCompleted = !task.isCompleted;
            }

            return task;
        });

        saveTasks();
        renderTasks(myTask);
    }

    // Delete task
    if (event.target.classList.contains("delete-btn")) {
        myTask = myTask.filter(function(task) {
            return task.id !== taskId;
        });

        saveTasks();
        renderTasks(myTask);
    }
});

// Search for tasks
if (searchBar) {
    searchBar.addEventListener("input", function() {
        const searchText = searchBar.value.toLowerCase();

        const filteredTasks = myTask.filter(function(task) {
            return task.title.toLowerCase().includes(searchText);
        });

        renderTasks(filteredTasks);
    });
}

// Load tasks when the page opens
loadTasks();
