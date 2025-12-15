
function showTricklists() {
    fetch("js/tricklists.json")
        .then(res => res.json())
        .then(data => {
            let tricklistsContainer = document.querySelector("#tricklists");
            let tricklists = [];

            data.tricklists.forEach(list => {
                tricklists.push(list.name);
            }); 
            tricklistsContainer.innerHTML = data.tricklists
                .map(list => `<p>${list.name}</p>`)
                .join("");
        });
}

window.addEventListener("DOMContentLoaded", showTricklists);