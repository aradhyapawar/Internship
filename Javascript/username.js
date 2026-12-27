function runQ5() {
  let username = prompt("Enter Username:");
  let valid = true;
  let hasNumber = false;
  if (username.length < 5) {
    console.log("Minimum 5 characters required");
    valid = false;
  }
  for (let i = 0; i < username.length; i++) {
    if (username[i] == " ") {
      console.log("Spaces not allowed");
      valid = false;
      break;
    }
  }
  let first = username[0];
  if (!((first >= "A" && first <= "Z") || (first >= "a" && first <= "z"))) {
    console.log("Must start with alphabet");
    valid = false;
  }
  for (let i = 0; i < username.length; i++) {
    if (username[i] >= "0" && username[i] <= "9") {
      hasNumber = true;
    }
  }
  if (hasNumber == false) {
    console.log("Must contain a number");
    valid = false;
  }
  let last = username[username.length - 1];
  if (last >= "0" && last <= "9") {
    console.log("Must not end with number");
    valid = false;
  }
  if (valid == true) {
    console.log("Valid Username");
  } else {
    console.log("Invalid Username");
  }
}
runQ5();
