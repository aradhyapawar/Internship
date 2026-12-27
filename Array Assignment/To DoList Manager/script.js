
let tasks = [];
function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value.trim();

    if (task === "") {
        alert("Please enter a task");
        return;
    }

    tasks.push(task);

    displayTasks();

    input.value = "";
}
function displayTasks() {

    let taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    tasks.forEach(function(task, index) {

        let li = document.createElement("li");

        let span = document.createElement("span");
        span.textContent = task;

        let deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.onclick = function() {
            deleteTask(index);
        };

        li.appendChild(span);
        li.appendChild(deleteButton);

        taskList.appendChild(li);

    });
}
function deleteTask(index) {

    tasks.splice(index, 1);

    displayTasks();
}


function clearAllTasks() {

    if (tasks.length === 0) {
        alert("No tasks to clear!");
        return;
    }

    tasks = [];

    displayTasks();

    alert("All tasks cleared successfully!");
}
