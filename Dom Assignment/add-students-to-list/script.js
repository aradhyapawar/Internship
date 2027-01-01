const studentForm = document.getElementById("studentForm");
const studentName = document.getElementById("studentName");
const studentList = document.getElementById("studentList");

studentForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const name = studentName.value.trim();

  if (name === "") return;

  const listItem = document.createElement("li");
  listItem.textContent = name;
  studentList.appendChild(listItem);
  studentName.value = "";
  studentName.focus();
});