const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const taskTime = document.getElementById("taskTime");
const addTaskBtn = document.getElementById("addTaskBtn");

const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");

const filterButtons = document.querySelectorAll(".filter-btn");

let tasks = [];
let currentFilter = "all";

// Load tasks on startup
window.onload = () => {
    const savedTasks = localStorage.getItem("tasks");

    if (savedTasks) {
        tasks = JSON.parse(savedTasks);
    }

    renderTasks();
};

// Add Task
addTaskBtn.addEventListener("click", addTask);

function addTask() {

    const title = taskInput.value.trim();
    const date = taskDate.value;
    const time = taskTime.value;

    if(title === ""){
        alert("Please enter a task.");
        return;
    }

    const task = {
        id: Date.now(),
        title,
        date,
        time,
        completed: false
    };

    tasks.push(task);

    saveTasks();
    renderTasks();

    taskInput.value = "";
    taskDate.value = "";
    taskTime.value = "";
}

// Render Tasks
function renderTasks(){

    taskList.innerHTML = "";

    let filteredTasks = [...tasks];

    // Search
    const searchText =
        searchInput.value.toLowerCase();

    filteredTasks = filteredTasks.filter(task =>
        task.title.toLowerCase().includes(searchText)
    );

    // Filter
    if(currentFilter === "completed"){
        filteredTasks =
            filteredTasks.filter(task => task.completed);
    }

    if(currentFilter === "pending"){
        filteredTasks =
            filteredTasks.filter(task => !task.completed);
    }

    filteredTasks.forEach(task => {

        const taskCard =
            document.createElement("div");

        taskCard.classList.add("task-card");

        if(task.completed){
            taskCard.classList.add("completed");
        }

        taskCard.innerHTML = `
            <div class="task-content">

                <h3>${task.title}</h3>

                <p>
                    📅 ${task.date || "No Date"}
                </p>

                <p>
                    ⏰ ${task.time || "No Time"}
                </p>

            </div>

            <div class="task-actions">

                <button
                    class="complete-btn"
                    onclick="toggleComplete(${task.id})"
                >
                    ✓
                </button>

                <button
                    class="edit-btn"
                    onclick="editTask(${task.id})"
                >
                    Edit
                </button>

                <button
                    class="delete-btn"
                    onclick="deleteTask(${task.id})"
                >
                    Delete
                </button>

            </div>
        `;

        taskList.appendChild(taskCard);
    });

    updateStats();
}

// Complete Task
function toggleComplete(id){

    tasks = tasks.map(task => {

        if(task.id === id){
            task.completed = !task.completed;
        }

        return task;
    });

    saveTasks();
    renderTasks();
}

// Edit Task
function editTask(id){

    const task =
        tasks.find(task => task.id === id);

    const newTitle =
        prompt("Edit Task", task.title);

    if(newTitle === null) return;

    task.title = newTitle;

    saveTasks();
    renderTasks();
}

// Delete Task
function deleteTask(id){

    const confirmDelete =
        confirm("Delete this task?");

    if(!confirmDelete) return;

    tasks =
        tasks.filter(task => task.id !== id);

    saveTasks();
    renderTasks();
}

// Statistics
function updateStats(){

    totalTasks.textContent =
        tasks.length;

    completedTasks.textContent =
        tasks.filter(task =>
            task.completed
        ).length;

    pendingTasks.textContent =
        tasks.filter(task =>
            !task.completed
        ).length;
}

// Save Local Storage
function saveTasks(){

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}

// Search
searchInput.addEventListener(
    "input",
    renderTasks
);

// Filters
filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        currentFilter =
            button.dataset.filter;

        renderTasks();
    });

});