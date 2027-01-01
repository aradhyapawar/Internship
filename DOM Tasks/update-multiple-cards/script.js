const updateCardsButton = document.getElementById("updateCardsBtn");

updateCardsButton.addEventListener("click", function () {
  const cards = document.querySelectorAll(".card");

  cards.forEach(function (card) {
    card.textContent = "JavaScript DOM Card";
  });
});