function runQ7() {
  let customer = prompt("Enter Customer Name:");
  let n = parseInt(prompt("Enter Number of Products:"));
  if (isNaN(n) || n <= 0) {
    console.log("Invalid Product Count");
    return;
  }
  let totalAmount = 0;
  let totalQuantity = 0;
  for (let i = 1; i <= n; i++) {
    let name = prompt("Enter Product Name:");
    let price = parseFloat(prompt("Enter Price:"));
    let quantity = parseInt(prompt("Enter Quantity:"));
    if (isNaN(price) || price < 0 || isNaN(quantity) || quantity <= 0) {
      console.log("Invalid Product Details");
      return;
    }
    let amount = price * quantity;
    totalAmount = totalAmount + amount;
    totalQuantity = totalQuantity + quantity;
    console.log(name, "Amount:", amount);
  }
  let discount = 0;
  if (totalAmount >= 10000) {
    discount = (totalAmount * 15) / 100;
  } else if (totalAmount >= 5000) {
    discount = (totalAmount * 10) / 100;
  } else if (totalAmount >= 1000) {
    discount = (totalAmount * 5) / 100;
  }
  let additionalDiscount = 0;
  if (totalQuantity > 5) {
    additionalDiscount = 100;
  }
  let finalAmount = totalAmount - discount - additionalDiscount;
  let category = "";
  if (finalAmount > 10000) {
    category = "Premium Customer";
  } else {
    category = "Regular Customer";
  }
  console.log("Customer:", customer);
  console.log("Total Quantity:", totalQuantity);
  console.log("Total Amount:", totalAmount);
  console.log("Discount:", discount);
  console.log("Additional Discount:", additionalDiscount);
  console.log("Final Amount:", finalAmount);
  console.log("Category:", category);
}
runQ7();
