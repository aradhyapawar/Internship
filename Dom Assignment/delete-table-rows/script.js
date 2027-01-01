const studentRows = document.getElementById("studentRows");
const statusText = document.getElementById("status");

studentRows.addEventListener("click", function (event) {
  if (event.target.classList.contains("deleteBtn")) {
    event.target.closest("tr").remove();
    statusText.textContent = "Student row deleted.";
  }
});