let tasks = [];

let taskList = document.getElementById("taskList");
let popup = document.getElementById("popup");
let addBtn = document.getElementById("addBtn");
let saveTask = document.getElementById("saveTask");
let closePopup = document.getElementById("closePopup");
let taskTitleInput = document.getElementById("taskTitle");
let taskDateInput = document.getElementById("taskDate");

if (localStorage.getItem("tasks")) {
    tasks = JSON.parse(localStorage.getItem("tasks"));
}

showTasks();

addBtn.onclick = function () {
    popup.style.display = "block";
}

closePopup.onclick = function () {
    popup.style.display = "none";
}

function showTasks() {
    taskList.innerHTML = "";
    for (let i = 0; i < tasks.length; i++) {
        let doneClass = tasks[i].done ? "done" : "";

        let taskHTML = `
            <div class="task ${doneClass}">
                <div>
                    <strong>${tasks[i].title}</strong><br>
                    <span class="date">${tasks[i].date}</span>
                </div>
                <div class="actions">
                    <i class="fas fa-check done" onclick="markDone(${i})"></i>
                    <i class="fas fa-pen edit" onclick="editTask(${i})"></i>
                    <i class="fas fa-trash delete" onclick="deleteTask(${i})"></i>
                </div>
            </div>
        `;
        taskList.innerHTML += taskHTML;
    }
}

saveTask.onclick = function () {
    let title = taskTitleInput.value;
    let date = taskDateInput.value;

    if (title === "" || date === "") {
        alert("أدخل عنوان وتاريخ المهمة");
        return;
    }

    tasks.push({
        title: title,
        date: date,
        done: false
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));

    taskTitleInput.value = "";
    taskDateInput.value = "";

    popup.style.display = "none";

    showTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    showTasks();
}

function editTask(index) {
    let newTitle = prompt("عدل المهمة:", tasks[index].title);
    if (newTitle !== null && newTitle !== "") {
        tasks[index].title = newTitle;
        localStorage.setItem("tasks", JSON.stringify(tasks));
        showTasks();
    }
}

function markDone(index) {
    tasks[index].done = !tasks[index].done;
    localStorage.setItem("tasks", JSON.stringify(tasks));
    showTasks();
}
