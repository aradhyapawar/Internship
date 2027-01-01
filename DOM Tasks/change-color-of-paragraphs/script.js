const highlightButton = document.getElementById("highlightBtn");

highlightButton.addEventListener("click", function () {
  const paragraphs = document.getElementsByClassName("info");

  for (let i = 0; i < paragraphs.length; i++) {
    paragraphs[i].style.color = "blue";
    paragraphs[i].style.backgroundColor = "lightyellow";
  }
});