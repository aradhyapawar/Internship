const heading = document.getElementById("welcomeHeading");
const changeButton = document.getElementById("changeHeadingBtn");

changeButton.addEventListener("click", function () {
  heading.textContent = "Welcome to JavaScript DOM";
});