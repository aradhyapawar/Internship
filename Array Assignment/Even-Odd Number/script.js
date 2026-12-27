
let numbers = [];

function addNumber() {

    let input = document.getElementById("numberInput");
    let value = input.value.trim();

    let message = document.getElementById("message");

    if (value === "") {
        message.textContent = "Please enter a valid number.";
        return;
    }

    let number = Number(value);

    if (!Number.isFinite(number)) {
        message.textContent = "Please enter a valid number.";
        return;
    }

    numbers.push(number);

    input.value = "";
    message.textContent = "";

    displayOriginal();

    document.getElementById("evenNumbers").innerHTML =
        "Click Show Even";

    document.getElementById("oddNumbers").innerHTML =
        "Click Show Odd";
}

function displayOriginal() {

    let original = document.getElementById("originalNumbers");

    original.innerHTML = "";

    numbers.forEach(function(number) {

        let span = document.createElement("span");

        span.textContent = number;
        span.className = "number-item";

        original.appendChild(span);

    });
}

function showEven() {

    let evenNumbers = numbers.filter(function(number) {
        return number % 2 === 0;
    });

    displayResults("evenNumbers", evenNumbers, "No even numbers");
}

function showOdd() {

    let oddNumbers = numbers.filter(function(number) {
        return number % 2 !== 0;
    });

    displayResults("oddNumbers", oddNumbers, "No odd numbers");
}

function displayResults(elementId, array, emptyMessage) {

    let element = document.getElementById(elementId);

    element.innerHTML = "";

    if (array.length === 0) {
        element.textContent = emptyMessage;
        return;
    }

    array.forEach(function(number) {

        let span = document.createElement("span");

        span.textContent = number;
        span.className = "number-item";

        element.appendChild(span);

    });
}

function clearNumbers() {

    numbers = [];

    document.getElementById("numberInput").value = "";

    document.getElementById("message").textContent = "";

    document.getElementById("originalNumbers").textContent =
        "No numbers added yet.";

    document.getElementById("evenNumbers").textContent =
        "No even numbers";

    document.getElementById("oddNumbers").textContent =
        "No odd numbers";
}

document.getElementById("numberInput").addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        addNumber();
    }

});
