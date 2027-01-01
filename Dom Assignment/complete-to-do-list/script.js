const todoForm = document.getElementById("todoForm");
const todoInput = document.getElementById("todoInput");
const todoList = document.getElementById("todoList");
const taskCount = document.getElementById("taskCount");

function updateCount() {
  const remaining = todoList.querySelectorAll("li:not(.completed)").length;
  taskCount.textContent = `${remaining} tasks remaining`;
}

todoForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const taskText = todoInput.value.trim();
  if (!taskText) return;

  const item = document.createElement("li");
  const text = document.createElement("span");
  text.textContent = taskText;

  const actions = document.createElement("div");
  actions.className = "task-actions";

  const doneButton = document.createElement("button");
  doneButton.textContent = "Done";
  doneButton.addEventListener("click", function () {
    item.classList.toggle("completed");
    updateCount();
  });

  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Delete";
  deleteButton.className = "delete";
  deleteButton.addEventListener("click", function () {
    item.remove();
    updateCount();
  });

  actions.append(doneButton, deleteButton);
  item.append(text, actions);
  todoList.appendChild(item);
  todoInput.value = "";
  todoInput.focus();
  updateCount();
});