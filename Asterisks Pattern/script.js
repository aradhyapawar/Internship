function printSquare(n) {
  const rows = [];
  for (let i = 0; i < n; i++) {
    rows.push("* ".repeat(n).trimEnd());
  }
  return rows.join("\n");
}

function printTriangle(n) {
  const rows = [];
  for (let i = 1; i <= n; i++) {
    rows.push("* ".repeat(i).trimEnd());
  }
  return rows.join("\n");
}

function printInvertedTriangle(n) {
  const rows = [];
  for (let i = n; i >= 1; i--) {
    rows.push("* ".repeat(i).trimEnd());
  }
  return rows.join("\n");
}

function printPyramid(n) {
  const rows = [];
  for (let i = 1; i <= n; i++) {
    rows.push(" ".repeat(n - i) + "* ".repeat(i).trimEnd());
  }
  return rows.join("\n");
}

function printDiamond(n) {
  const rows = [];
  for (let i = 1; i <= n; i++) {
    rows.push(" ".repeat(n - i) + "* ".repeat(2 * i - 1).split("").join(" "));
  }
  for (let i = n - 1; i >= 1; i--) {
    rows.push(" ".repeat(n - i) + "* ".repeat(2 * i - 1).split("").join(" "));
  }
  return rows.join("\n");
}

function printNumberPyramid(n) {
  const rows = [];
  for (let i = 1; i <= n; i++) {
    rows.push(" ".repeat(n - i) + String(i).repeat(2 * i - 1).split("").join(""));
  }
  return rows.join("\n");
}

function printPascalsTriangle(n) {
  const rows = [];
  for (let i = 0; i < n; i++) {
    const values = [];
    let value = 1;
    for (let j = 0; j <= i; j++) {
      values.push(value);
      value = value * (i - j) / (j + 1);
    }
    rows.push(" ".repeat(n - i) + values.join(" "));
  }
  return rows.join("\n");
}

function printHollowSquare(n) {
  const rows = [];
  for (let i = 0; i < n; i++) {
    if (i === 0 || i === n - 1) {
      rows.push("* ".repeat(n).trimEnd());
    } else {
      rows.push("*" + " ".repeat(Math.max(0, 2 * n - 3)) + "*");
    }
  }
  return rows.join("\n");
}

function printHourglass(n) {
  const rows = [];
  for (let i = n; i >= 1; i--) {
    rows.push(" ".repeat(n - i) + "* ".repeat(2 * i - 1).trimEnd());
  }
  for (let i = 2; i <= n; i++) {
    rows.push(" ".repeat(n - i) + "* ".repeat(2 * i - 1).trimEnd());
  }
  return rows.join("\n");
}

function printZigZag(n) {
  const width = 2 * n - 1;
  const grid = Array.from({ length: n }, () => Array(width).fill(" "));
  let row = 0;
  let direction = 1;

  for (let column = 0; column < width; column++) {
    grid[row][column] = "*";
    if (row === n - 1) direction = -1;
    if (row === 0) direction = 1;
    row += direction;
  }

  return grid.map(line => line.join(" ")).join("\n");
}

const assignments = [
  { title: "Print a Square of Asterisks", run: printSquare },
  { title: "Print a Right-Angled Triangle", run: printTriangle },
  { title: "Print an Inverted Right-Angled Triangle", run: printInvertedTriangle },
  { title: "Print a Pyramid", run: printPyramid },
  { title: "Print a Diamond", run: printDiamond },
  { title: "Number Pyramid", run: printNumberPyramid },
  { title: "Pascal's Triangle", run: printPascalsTriangle },
  { title: "Hollow Square", run: printHollowSquare },
  { title: "Hourglass Pattern", run: printHourglass },
  { title: "Zig-Zag Pattern", run: printZigZag }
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
    const input = window.prompt("Enter a number from 1 to 20:");
    if (input === null) return;

    const n = Number(input);
    if (!Number.isInteger(n) || n < 1 || n > 20) {
      resultTitle.textContent = "Invalid input";
      resultText.textContent = "Please enter a whole number from 1 to 20.";
      return;
    }

    resultTitle.textContent = `Task ${index + 1}: ${assignment.title}`;
    resultText.textContent = assignment.run(n);
  });

  assignmentGrid.appendChild(button);
});

clearButton.addEventListener("click", () => {
  resultTitle.textContent = "Your pattern will appear here";
  resultText.textContent = "Select an assignment and enter a number to get started.";
});
