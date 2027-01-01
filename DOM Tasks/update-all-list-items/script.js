const updateButton = document.getElementById("updateLanguagesBtn");

updateButton.addEventListener("click", function () {
  const languageItems = document.getElementsByTagName("li");

  for (let i = 0; i < languageItems.length; i++) {
    languageItems[i].textContent = "Language Updated";
  }
});