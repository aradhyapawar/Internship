function runQ3() {
  let balance = 10000;
    switch (choice) {
      case 1:
        console.log("Balance:", balance);
        break;
      case 2:
        let deposit = parseFloat(prompt("Enter deposit amount:"));
        if (deposit > 0) {
          balance = balance + deposit;
          console.log("Deposit Successful");
          console.log("Current Balance:", balance);
        } else {
          console.log("Invalid Amount");
        }
        break;
      case 3:
        let withdraw = parseFloat(prompt("Enter withdrawal amount:"));
        if (isNaN(withdraw) || withdraw <= 0) {
          console.log("Invalid Amount");
        } else if (withdraw > balance) {
          console.log("Insufficient Balance");
        } else if (withdraw % 100 != 0) {
          console.log("Enter multiple of 100");
        } else {
          balance = balance - withdraw;
          console.log("Remaining Balance:", balance);
        }
        break;
      case 4:
        console.log("Thank You");
        break;
      default:
        console.log("Invalid Choice");
    }
  } while (choice != 4);
}
runQ3();
