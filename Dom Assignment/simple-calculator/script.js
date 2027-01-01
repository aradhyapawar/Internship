const display = document.getElementById("display");
const keys = document.querySelector(".keys");
let expression = "";

keys.addEventListener("click", function (event) {
  const button = event.target.closest("button");
  if (!button) return;

  if (button.classList.contains("clear")) {
    expression = "";
    display.value = "0";
    return;
  }

  if (button.classList.contains("equals")) {
    try {
      if (!/^[0-9+*/.() -]+$/.test(expression) || expression.trim() === "") {
        display.value = "Error";
      } else {
        const result = Function('"use strict"; return (' + expression + ')')();
        display.value = Number.isFinite(result) ? String(result) : "Error";
      }
    } catch {
      display.value = "Error";
    }
    expression = display.value === "Error" ? "" : display.value;
    return;
  }

  const value = button.dataset.value;
  if (value === "back") {
    expression = expression.slice(0, -1);
  } else if (value) {
    expression += value;
  }

  display.value = expression || "0";
});