
function populateFavoritesTable() {
    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
    let tbody = document.querySelector("tbody");

    tbody.innerHTML = "";

    favorites.forEach(trick => {
        let row = document.createElement("tr");

        let trickCell = document.createElement("td");
        trickCell.textContent = trick;

        row.appendChild(trickCell);

        tbody.appendChild(row);
    });
}

window.addEventListener("DOMContentLoaded", populateFavoritesTable);
