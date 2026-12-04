"use strict";

const gameList = document.querySelector("#game-list");
const themeToggle = document.querySelector("#theme-toggle");
const savedCount = document.querySelector("#saved-count");

let savedGames = [];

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
                        <button type="button" class="btn btn-solid theme-primary save-button" data-id="${game.id}" aria-pressed="false">Save</button>
                    </div>
                </div>
            </article>
        </div>
    `).join("");

    const saveButtons = document.querySelectorAll(".save-button");

    saveButtons.forEach(button => {
        button.addEventListener("click", toggleSave);
    });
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

// Save or remove a game.
function toggleSave(event) {
    const button = event.currentTarget;
    const gameId = Number(button.dataset.id);

    if (savedGames.includes(gameId)) {
        savedGames = savedGames.filter(id => id !== gameId);
        button.textContent = "Save";
        button.classList.remove("saved");
        button.setAttribute("aria-pressed", "false");
    } else {
        savedGames.push(gameId);
        button.textContent = "Saved";
        button.classList.add("saved");
        button.setAttribute("aria-pressed", "true");
    }

    savedCount.textContent = savedGames.length;
}

if (themeToggle) {
    themeToggle.addEventListener("click", toggleTheme);
}

renderGames();