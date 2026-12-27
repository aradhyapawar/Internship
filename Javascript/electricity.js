function runQ1() {
  let units = parseInt(prompt("Enter electricity units:"));
  let bill = 0;
  let surcharge = 0;
  if (isNaN(units) || units < 0) {
    console.log("Invalid Units");
    return;
  }
  if (units <= 100) {
    bill = units * 2;
  } else if (units <= 200) {
    bill = 200 + (units - 100) * 3;
  } else {
    bill = 500 + (units - 200) * 5;
  }
  if (bill > 1000) {
    surcharge = (bill * 5) / 100;
  }
  console.log("Units:", units);
  console.log("Electricity Charges:", bill);
  console.log("Surcharge:", surcharge);
  console.log("Final Bill:", bill + surcharge);
}
