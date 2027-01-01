const sampleBox = document.getElementById("sampleBox");

document.getElementById("addBtn").addEventListener("click", function () {
  sampleBox.classList.add("highlight");
});

document.getElementById("removeBtn").addEventListener("click", function () {
  sampleBox.classList.remove("highlight");
});

document.getElementById("toggleBtn").addEventListener("click", function () {
  sampleBox.classList.toggle("highlight");
});