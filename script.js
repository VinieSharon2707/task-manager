let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filter = "all";

function renderTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    let search = document.getElementById("search").value.toLowerCase();

    tasks
        .filter(t => 
            (filter === "all" || 
            (filter === "completed" && t.completed) || 
            (filter === "pending" && !t.completed))
        )
        .filter(t => t.title.toLowerCase().includes(search))
        .forEach((task, index) => {

            let div = document.createElement("div");
            div.className = "task-card";

            div.innerHTML = `
                <div class="task-left">
                    <div class="task-title ${task.completed ? 'completed' : ''}">
                        ${task.title}
                    </div>
                    <div class="task-meta">
                        📅 ${task.date || ""} | 
                        📂 ${task.category || ""} | 
                        <span class="${task.priority?.toLowerCase()}">${task.priority || ""}</span>
                    </div>
                </div>

                <div class="actions">
                    <button onclick="toggleTask(${index})">✔</button>
                    <button onclick="editTask(${index})">✏</button>
                    <button onclick="deleteTask(${index})">✖</button>
                </div>
            `;

            list.appendChild(div);
        });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
    let title = document.getElementById("title").value;
    let date = document.getElementById("date").value;
    let priority = document.getElementById("priority").value;
    let category = document.getElementById("category").value;

    if (!title) return;

    tasks.push({
        title, date, priority, category,
        completed: false
    });

    document.querySelectorAll(".form input").forEach(i => i.value = "");
    renderTasks();
}

function deleteTask(i) {
    tasks.splice(i, 1);
    renderTasks();
}

function toggleTask(i) {
    tasks[i].completed = !tasks[i].completed;
    renderTasks();
}

function editTask(i) {
    let newTitle = prompt("Edit task", tasks[i].title);
    if (newTitle) {
        tasks[i].title = newTitle;
        renderTasks();
    }
}

function filterTasks(type) {
    filter = type;
    renderTasks();
}

function searchTask() {
    renderTasks();
}

renderTasks();