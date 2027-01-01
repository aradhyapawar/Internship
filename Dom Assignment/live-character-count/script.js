const messageInput = document.getElementById("message");
const countText = document.getElementById("count");
const maxCharacters = 200;

messageInput.addEventListener("input", function () {
  countText.textContent = `${messageInput.value.length} / ${maxCharacters} characters`;
});