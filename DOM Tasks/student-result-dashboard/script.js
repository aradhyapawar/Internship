const showResultsButton = document.getElementById("showResultsBtn");
const resultContainer = document.getElementById("resultContainer");

showResultsButton.addEventListener("click", function () {
  const studentNames = document.getElementsByClassName("student-name");
  const studentRows = document.getElementsByTagName("tr");
  const resultHeading = document.querySelector("#resultHeading");
  const allMarks = document.querySelectorAll(".student-mark");

  let totalMarks = 0;
  let highestMarks = 0;

  allMarks.forEach(function (markCell) {
    const marks = Number(markCell.textContent);
    totalMarks += marks;

    if (marks > highestMarks) {
      highestMarks = marks;
    }
  });

  resultHeading.textContent = "Student Results";

  resultContainer.innerHTML = `
    <h2>Result Summary</h2>
    <p><strong>Total Students:</strong> ${studentNames.length}</p>
    <p><strong>Total Marks:</strong> ${totalMarks}</p>
    <p><strong>Highest Marks:</strong> ${highestMarks}</p>
    <h2>Marks Table</h2>
    <table>
      <thead>
        <tr><th>Student</th><th>Marks</th></tr>
      </thead>
      <tbody>
        <tr><td class="student-name">Rahul</td><td class="student-mark">85</td></tr>
        <tr><td class="student-name">Priya</td><td class="student-mark">92</td></tr>
        <tr><td class="student-name">Amit</td><td class="student-mark">68</td></tr>
        <tr><td class="student-name">Sneha</td><td class="student-mark">78</td></tr>
        <tr><td class="student-name">Neha</td><td class="student-mark">95</td></tr>
      </tbody>
    </table>
  `;
});