const loadProductsButton = document.getElementById("loadProductsBtn");
const productContainer = document.getElementById("productContainer");

loadProductsButton.addEventListener("click", function () {
  productContainer.innerHTML = `
    <div class="product-card">
      <h2>Keyboard</h2>
      <p class="price">₹799</p>
      <button type="button">Buy Now</button>
    </div>
    <div class="product-card">
      <h2>Mouse</h2>
      <p class="price">₹399</p>
      <button type="button">Buy Now</button>
    </div>
    <div class="product-card">
      <h2>Monitor</h2>
      <p class="price">₹8,999</p>
      <button type="button">Buy Now</button>
    </div>
  `;
});