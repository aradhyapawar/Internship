
let marks = [];
function addMarks() {

    let input = document.getElementById("marksInput");

    let mark = Number(input.value);

    if (input.value.trim() === "" || !Number.isFinite(mark) || mark < 0 || mark > 100) {
        alert("Please enter valid marks between 0 and 100!");
        return;
    }
    marks.push(mark);
    displayMarks();
    input.value = "";
    clearResults();
}

function displayMarks() {

    let marksList = document.getElementById("marksList");

    marksList.innerHTML = "";

    marks.forEach(function(mark, index) {

        let li = document.createElement("li");

        li.textContent = "Student " + (index + 1) + ": " + mark;

        marksList.appendChild(li);

    });
}

function calculateMarks() {

    if (marks.length === 0) {
        alert("Please add student marks first!");
        return;
    }

    let total = marks.reduce(function(sum, mark) {
        return sum + mark;
    }, 0);

    let average = total / marks.length;

  
    let highest = Math.max(...marks);

  
    let lowest = Math.min(...marks);

    document.getElementById("average").textContent = average.toFixed(2);

    document.getElementById("highest").textContent = highest;

    document.getElementById("lowest").textContent = lowest;
}

function resetMarks() {

    marks = [];

    document.getElementById("marksInput").value = "";

    document.getElementById("marksList").innerHTML = "";

    clearResults();
}
function clearResults() {

    document.getElementById("average").textContent = "-";

    document.getElementById("highest").textContent = "-";

    document.getElementById("lowest").textContent = "-";
}
