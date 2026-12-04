"use strict";

const gameList = document.querySelector("#game-list");
const themeToggle = document.querySelector("#theme-toggle");

// Display game cards from the game data.
function renderGames() {
    if (!gameList) {
        return;
    }

    gameList.innerHTML = games.map(game => `
        <div class="col-12 md:col-6 lg:col-3">
            <article class="card game-card">
                <img src="${game.image}" alt="${game.title}" class="card-img-top">
                <div class="card-body">
                    <h3>${game.title}</h3>
                    <p class="game-category">${game.category}</p>
                    <p class="game-description">${game.description}</p>
                    <div class="card-buttons">
                        <a href="detail.html?id=${game.id}" class="btn btn-solid theme-primary">Details</a>
                        <button type="button" class="btn btn-solid theme-primary" data-id="${game.id}" disabled>Save</button>
                    </div>
                </div>
            </article>
        </div>
    `).join("");
}

// Switch the page theme.
function toggleTheme() {
    const html = document.documentElement;

    if (html.getAttribute("data-bs-theme") === "dark") {
        html.setAttribute("data-bs-theme", "light");
        themeToggle.textContent = "Dark Mode";
        themeToggle.setAttribute("aria-pressed", "false");
    } else {
        html.setAttribute("data-bs-theme", "dark");
        themeToggle.textContent = "Light Mode";
        themeToggle.setAttribute("aria-pressed", "true");
    }
}

if (themeToggle) {
    themeToggle.addEventListener("click", toggleTheme);
}

renderGames();