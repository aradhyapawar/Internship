const heading = document.getElementById("mainHeading");
const button = document.getElementById("changeBtn");

button.addEventListener("click", function () {
  heading.textContent = "Heading Changed Successfully!";
});