const showMessageButton = document.getElementById("showMessageBtn");

showMessageButton.addEventListener("click", function () {
  const firstMessage = document.querySelector(".message");
  firstMessage.textContent = "This is the first message";
});