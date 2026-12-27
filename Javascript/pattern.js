function runQ4() {
  let n = parseInt(prompt("Enter a number:"));
  if (isNaN(n) || n <= 0) {
    console.log("Invalid Number");
  } 
  else {
    for (let i = 1; i <= n; i++) {
      let str = "";
      for (let j = 1; j <= i; j++) {
        str = str + j;
      }
      console.log(str);
    }
    console.log("Reverse Pattern");
    for (let i = n; i >= 1; i--) {
      let str = "";

      for (let j = 1; j <= i; j++) {
        str = str + j;
      }

      console.log(str);
    }
  }
}
runQ4();
