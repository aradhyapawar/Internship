const picture = document.getElementById("picture");
const imageName = document.getElementById("imageName");
const changeButton = document.getElementById("changeBtn");

const images = [
  { src: "assets/mountain.svg", name: "Mountain" },
  { src: "assets/ocean.svg", name: "Ocean" },
  { src: "assets/forest.svg", name: "Forest" }
];

let currentImage = 0;

changeButton.addEventListener("click", function () {
  currentImage = (currentImage + 1) % images.length;
  picture.setAttribute("src", images[currentImage].src);
  picture.setAttribute("alt", images[currentImage].name + " illustration");
  imageName.textContent = images[currentImage].name;
});