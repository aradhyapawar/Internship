const assignments = [
  {
    title: "Count the number of vowels",
    run: text => {
      const matches = text.match(/[aeiou]/gi);
      return `Number of vowels: ${matches ? matches.length : 0}`;
    }
  },
  {
    title: "Check if a string is a palindrome",
    run: text => {
      const normalized = text.toLowerCase().replace(/[^a-z0-9]/g, "");
      const reversed = [...normalized].reverse().join("");
      return normalized === reversed ? "The string is a palindrome." : "The string is not a palindrome.";
    }
  },
  {
    title: "Extract the first word of a sentence",
    run: text => {
      const words = text.trim().split(/\s+/);
      return text.trim() ? `First word: ${words[0]}` : "No word was entered.";
    }
  },
  {
    title: "Replace all spaces with hyphens",
    run: text => text.replace(/ /g, "-")
  },
  {
    title: "Split a string into an array of words",
    run: text => {
      const words = text.trim() ? text.trim().split(/\s+/) : [];
      return JSON.stringify(words, null, 2);
    }
  },
  {
    title: "Convert the first letter of each word to uppercase",
    run: text => text.toLowerCase().replace(/\b[a-z]/g, character => character.toUpperCase())
  },
  {
    title: "Reverse characters manually",
    run: text => {
      let reversed = "";
      for (let i = text.length - 1; i >= 0; i--) {
        reversed += text[i];
      }
      return reversed;
    }
  },
  {
    title: "Count occurrences of a specific character",
    run: text => {
      const character = window.prompt("Enter the character to count:");
      if (character === null) return "Operation cancelled.";
      if (character.length !== 1) return "Please enter exactly one character.";
      const count = [...text].filter(item => item === character).length;
      return `The character "${character}" occurs ${count} time(s).`;
    }
  },
  {
    title: "Remove all non-alphanumeric characters",
    run: text => text.replace(/[^a-z0-9]/gi, "")
  },
  {
    title: "Check if a string starts and ends with the same character",
    run: text => {
      if (!text.length) return "The string is empty.";
      return text[0] === text[text.length - 1]
        ? "The string starts and ends with the same character."
        : "The string does not start and end with the same character.";
    }
  },
  {
    title: "Convert the given string to capitalize",
    run: text => text.toUpperCase()
  },
  {
    title: "Convert the given string to lower case",
    run: text => text.toLowerCase()
  }
];

const assignmentGrid = document.getElementById("assignmentGrid");
const resultTitle = document.getElementById("resultTitle");
const resultText = document.getElementById("resultText");
const clearButton = document.getElementById("clearButton");

assignments.forEach((assignment, index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "assignment-button";

  const number = document.createElement("span");
  number.className = "number";
  number.textContent = String(index + 1).padStart(2, "0");

  const name = document.createElement("span");
  name.className = "assignment-name";
  name.textContent = assignment.title;

  button.append(number, name);
  button.addEventListener("click", () => {
    const text = window.prompt("Enter a string:");
    if (text === null) return;

    resultTitle.textContent = `Assignment ${index + 1}: ${assignment.title}`;
    resultText.textContent = assignment.run(text);
  });

  assignmentGrid.appendChild(button);
});

clearButton.addEventListener("click", () => {
  resultTitle.textContent = "Your result will appear here";
  resultText.textContent = "Select any assignment above to get started.";
});
