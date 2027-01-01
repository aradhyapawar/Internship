const showStudentButton = document.getElementById("showStudentBtn");
const studentDetails = document.getElementById("studentDetails");

showStudentButton.addEventListener("click", function () {
  studentDetails.innerHTML = `
    <h2>Student Details</h2>
    <p><strong>Student Name:</strong> Aarav Sharma</p>
    <p><strong>Course:</strong> Master of Computer Applications (MCA)</p>
    <p><strong>Duration:</strong> 2 Years</p>
  `;
});