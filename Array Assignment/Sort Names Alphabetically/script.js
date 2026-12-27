
let names = [];
function addName() {

    let input = document.getElementById("nameInput");

    let name = input.value.trim();

    let message = document.getElementById("message");
    if (name === "") {
        message.textContent = "Please enter a name!";
        message.style.color = "red";
        return;
    }
    names.push(name);
    input.value = "";
    displayNames();

    message.textContent = "Name added successfully!";
    message.style.color = "green";
}

function displayNames() {

    let nameList = document.getElementById("nameList");

    nameList.innerHTML = "";

    if (names.length === 0) {
        nameList.innerHTML =
            '<li class="empty">No names added yet.</li>';
        return;
    }

    names.forEach(function(name) {

        let li = document.createElement("li");

        li.textContent = name;

        nameList.appendChild(li);

    });
}

function sortNames() {

    let message = document.getElementById("message");

    if (names.length === 0) {
        message.textContent = "Please add names before sorting!";
        message.style.color = "red";
        return;
    }

    names.sort(function(a, b) {
        return a.localeCompare(b, undefined, {
            sensitivity: "base"
        });
    });

    displayNames();

    message.textContent = "Names sorted alphabetically!";
    message.style.color = "green";
}

function resetNames() {

    names = [];

    document.getElementById("nameInput").value = "";

    document.getElementById("message").textContent = "";

    displayNames();
}

document.getElementById("nameInput").addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        addName();
    }

});
