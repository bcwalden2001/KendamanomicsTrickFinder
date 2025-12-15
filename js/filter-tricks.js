function filterTricks() {
    fetch("js/tricklists.json")
        .then(res => res.json())
        .then(data => {
            let searchInput = document.querySelector("input[type='text']");
            let resultsContainer = searchInput.nextElementSibling;

            // Flatten all tricks into a single array for Fuse.js
            const allTricks = [];
            data.tricklists.forEach(list => {
                const tricklist = list.name;
                const difficulties = list.difficulties;
                for (let difficulty in difficulties) {
                    difficulties[difficulty].forEach(trick => {
                        allTricks.push({
                            trick: trick,
                            tricklist: tricklist,
                            difficulty: difficulty
                        });
                    });
                }
            });

            // Initialize Fuse.js
            const fuse = new Fuse(allTricks, {
                keys: ['trick'],    // Search only by trick name
                threshold: 0.3,     // Adjust 0-1 for fuzziness (higher = more fuzzy)
                includeScore: true
            });

            searchInput.addEventListener("input", () => {
                let query = searchInput.value.trim();
                let results = query ? fuse.search(query).map(r => r.item) : [];

                if (results.length > 0) {
                    resultsContainer.innerHTML = results
                        .map(r => `<p>${r.trick} - ${r.tricklist} (${r.difficulty}) </p>`)
                        .join("");
                } else {
                    resultsContainer.innerHTML = "<p>No results found</p>";
                }
            });
        })
        .catch(err => console.error("Failed to load JSON:", err));
}

window.addEventListener("DOMContentLoaded", filterTricks);
