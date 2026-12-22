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

//global array
let myTask = [];

//DOM elements
const taskForm= document.getElementById("task-form");
const ListContainer= document.getElementById("task-list");
const searchBar = document.getElementById("search-bar");

//Restore saved tasks from local storage and display them 
function loadTasks(){
    const storedLibrary= localStorage.getItem("myTask");
    if(storedLibrary){
        myTask = JSON.parse(storedLibrary);
    }else{ 
        myTask= [];
    }
    renderLibrary(myTask);
}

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

//Rebuilds the task cards shown in localStorage
function renderTasks(taskToDisplay){
    ListContainer.innerHTML="";
    if (tasksToDisplay.length === 0) {
        taskList.innerHTML = "<p>No tasks yet. Add a task to get started!</p>";
        return;
    }
    taskToDisplay.forEach( (task) => {
        const card= document.createElement("div");
        card.classList.add("task-item");
         
        if(task.iscompleted) { card.classList.add("completed");} 

        card.innerHTML=`
            <div>
                <h3> ${task.description}</h3>
                <p> <strong> Title </strong>${task.title}</p> 
                <p> <strong> Priotity </strong>${task.priority}</p>
                <p> <strong> Status </strong>${task.iscompleted ? "Completed" : "Not Completed"}</p>
            </div>
            <div class="task-action"> 
                <button claas="toggle-btn" data-id="${task.id}>Toggle Status</button>
                <button class="delete-btn" data-id="${task.id}>Delete</button>
            </div>
        `; 
        taskList.appendChild(card);
    });
}

// Add a new task when the form is submitted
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
        isCompleted: false
    };

    myTask.push(newTask);

    saveTasks();
    renderTasks(myTask);

    taskForm.reset();
});

// Complete a task or change it back to not completed
taskList.addEventListener("click", function(event) {
    const taskId = Number(event.target.dataset.id);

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

    // Delete a task
    if (event.target.classList.contains("delete-btn")) {
        myTask = myTask.filter(function(task) {
            return task.id !== taskId;
        });

        saveTasks();
        renderTasks(myTask);
    }
});

// Load tasks when the page first opens
loadTasks();
