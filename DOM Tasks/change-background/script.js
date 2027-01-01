const colorButtons = document.querySelectorAll("[data-color]");
const resetButton = document.getElementById("resetBtn");

colorButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    document.body.style.backgroundColor = button.dataset.color;
  });
});

resetButton.addEventListener("click", function () {
  document.body.style.backgroundColor = "#f3f6fb";
});