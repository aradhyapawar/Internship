const countBoxesButton = document.getElementById("countBoxesBtn");
const changeBoxesButton = document.getElementById("changeBoxesBtn");
const result = document.getElementById("result");

countBoxesButton.addEventListener("click", function () {
  const boxes = document.getElementsByClassName("box");
  result.textContent = "Total boxes: " + boxes.length;
});

changeBoxesButton.addEventListener("click", function () {
  const boxes = document.getElementsByClassName("box");

  for (let i = 0; i < boxes.length; i++) {
    boxes[i].style.backgroundColor = "lightblue";
  }
});