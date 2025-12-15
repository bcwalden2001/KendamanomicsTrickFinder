
function letElementsMove(){
    let hamburger = document.querySelector("span");
    let dropdownMenu = hamburger.nextElementSibling;
    let main = document.querySelector("main");
    hamburger.addEventListener("click", () => {
        dropdownMenu.classList.toggle("move");
        main.classList.toggle("move");
    });
}

function handleRandomTrick() {
    fetch("js/tricklists.json")
        .then(res => res.json())
        .then(data => {
            let resultContainer = document.querySelector("#result");
            let results = [];

            data.tricklists.forEach(list => {
                let difficulties = list.difficulties;

                for (let difficulty in difficulties) {
                    difficulties[difficulty].forEach(trick => {
                        results.push(trick);
                    });
                }
            });

            let button = document.querySelector("button");

            button.addEventListener("click", () => {
                let randomTrick = results[Math.floor(Math.random() * results.length)];

                resultContainer.innerHTML = 
                `
                    ${randomTrick}
                    <span id="fav-icon"><img src="images/star-outline.png" style="width: 9%;"></span>
                `;
                
                let favIcon = document.querySelector("#fav-icon");
                favIcon.style.cursor = "pointer";

                favIcon.addEventListener("click", () => {
                    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
                    let img = favIcon.querySelector("img");

                    if (img.src.includes("images/star-outline.png")) {
                        img.src = "images/star-filled.png";

                        favorites.push(randomTrick);
                        console.log(randomTrick + " has been stored in favorites");

                    } else {
                        img.src = "images/star-outline.png";

                        favorites = favorites.filter(t => t !== randomTrick);
                        console.log(randomTrick + " has been removed from favorites");
                    }

                    localStorage.setItem("favorites", JSON.stringify(favorites));
                    console.log("favorites:", favorites);
                });
            });
        });
}

// // Returns all favorited tricks from local storage
// function addFavoritesToTable() {
//     let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
//     let favoritesTable = document.querySelector("table");
//     // Display the favorited tricks as rows in the table
// }

function allowPrintPage() {
    let printButton = document.querySelector("footer button");
    printButton.addEventListener("click", () => {
        window.print()
    })
}

window.addEventListener("DOMContentLoaded", letElementsMove);
window.addEventListener("DOMContentLoaded", handleRandomTrick);
// window.addEventListener("DOMContentLoaded", addFavoritesToTable);
window.addEventListener("DOMContentLoaded", allowPrintPage);
