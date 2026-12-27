
let items = [
    "Apple",
    "Banana",
    "Mango",
    "Orange",
    "Grapes",
    "Pineapple",
    "Watermelon",
    "Strawberry"
];
function displayArray() {

    let arrayDisplay = document.getElementById("arrayDisplay");

    arrayDisplay.innerHTML = "";

    items.forEach(function(item, index) {

        let span = document.createElement("span");

        span.textContent = item;
        span.className = "array-item";
        span.id = "item-" + index;

        arrayDisplay.appendChild(span);

    });
}

function searchElement() {

    let searchValue = document
        .getElementById("searchInput")
        .value.trim();

    let result = document.getElementById("result");

    document.querySelectorAll(".array-item").forEach(function(item) {
        item.classList.remove("highlight");
    });

    if (searchValue === "") {
        result.textContent = "Please enter a value to search!";
        result.className = "error";
        return;
    }

    let foundIndex = items.findIndex(function(item) {

        return String(item).toLowerCase() === searchValue.toLowerCase();

    });

    if (foundIndex !== -1) {

        document.getElementById("item-" + foundIndex)
            .classList.add("highlight");

        result.textContent =
            "Element Found: " + items[foundIndex];

        result.className = "success";

    } else {

        result.textContent = "Not Found! Please try another value.";

        result.className = "error";

    }
}

displayArray();
document.getElementById("searchInput").addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        searchElement();
    }

});
