function runQ6() {
  let str = prompt("Enter a sentence:");
  let characters = 0;
  let vowels = 0;
  let consonants = 0;
  let spaces = 0;
  let reverse = "";
  for (let i = 0; i < str.length; i++) {
    let ch = str[i];
    if (ch == " ") {
      spaces++;
    } else {
      characters++;
    }
    if (
      ch == "a" ||
      ch == "e" ||
      ch == "i" ||
      ch == "o" ||
      ch == "u" ||
      ch == "A" ||
      ch == "E" ||
      ch == "I" ||
      ch == "O" ||
      ch == "U"
    ) {
      vowels++;
    } else if ((ch >= "a" && ch <= "z") || (ch >= "A" && ch <= "Z")) {
      consonants++;
    }
  }
  for (let i = str.length - 1; i >= 0; i--) {
    reverse = reverse + str[i];
  }
  let word = "";
  let longest = "";
  for (let i = 0; i <= str.length; i++) {
    if (str[i] == " " || i == str.length) {
      if (word.length > longest.length) {
        longest = word;
      }
      word = "";
    } else {
      word = word + str[i];
    }
  }
  console.log("Characters:", characters);
  console.log("Vowels:", vowels);
  console.log("Consonants:", consonants);
  console.log("Spaces:", spaces);
  console.log("Reverse:", reverse);
  console.log("Longest Word:", longest);
}
runQ6();
