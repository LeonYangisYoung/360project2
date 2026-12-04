"use strict";

const gameList = document.querySelector("#game-list");
const themeToggle = document.querySelector("#theme-toggle");
const savedCount = document.querySelector("#saved-count");
const detailTitle = document.querySelector("#detail-title");
const readMore = document.querySelector("#read-more");
const contactForm = document.querySelector("#contact-form");
const message = document.querySelector("#message");
const characterCount = document.querySelector("#character-count");
const confirmation = document.querySelector("#confirmation");

let savedGames = [];

const gameDetails = [
    {
        overview: "Detroit: Become Human follows three androids in a futuristic city where humans and machines live together.",
        extra: "The choices made by the player change the story, relationships, and endings of the characters.",
        features: ["Multiple endings", "Player choices", "Interactive storytelling"]
    },
    {
        overview: "Elden Ring takes place in the Lands Between, a fantasy world filled with dangerous enemies and ancient ruins.",
        extra: "Players can explore freely, discover different weapons, and develop their own fighting styles.",
        features: ["Open-world exploration", "Boss battles", "Character customization"]
    },
    {
        overview: "Death Stranding follows Sam Porter Bridges as he delivers supplies across a broken world.",
        extra: "Players must manage their equipment, cross difficult terrain, and help reconnect isolated communities.",
        features: ["Cargo delivery", "World exploration", "Online cooperation"]
    },
    {
        overview: "Cyberpunk 2077 takes place in Night City, where technology plays an important role in everyday life.",
        extra: "Players control a mercenary named V and explore a city filled with different characters and stories.",
        features: ["Open-world exploration", "Character customization", "Story choices"]
    },
    {
        overview: "Sekiro: Shadows Die Twice follows a shinobi on a dangerous journey through a fictional version of Japan.",
        extra: "The game focuses on timing, sword combat, and learning the attack patterns of enemies.",
        features: ["Sword combat", "Stealth gameplay", "Challenging bosses"]
    },
    {
        overview: "Final Fantasy XV follows Prince Noctis and his three friends on a journey through a fantasy world.",
        extra: "Players explore different locations, fight monsters, and experience the friendship between the main characters.",
        features: ["Action combat", "Open-world exploration", "Character relationships"]
    },
    {
        overview: "Cairn is a climbing game where players must find their own way up a challenging mountain.",
        extra: "Players need to manage their supplies, control their movements, and choose safe climbing routes.",
        features: ["Mountain climbing", "Resource management", "Route planning"]
    },
    {
        overview: "No Man's Sky allows players to travel through a vast universe and explore different planets.",
        extra: "Players can discover creatures, collect resources, build bases, and travel between star systems.",
        features: ["Space exploration", "Base building", "Resource collection"]
    }
];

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

// Display information for the selected game.
function renderDetails() {
    if (!detailTitle) {
        return;
    }

    const parameters = new URLSearchParams(window.location.search);
    const gameId = Number(parameters.get("id"));
    const game = games.find(item => item.id === gameId) || games[0];
    const details = gameDetails[game.id - 1];

    document.title = game.title + " - Game Library";

    detailTitle.textContent = game.title;

    document.querySelector("#detail-description").textContent = game.description;

    const image = document.querySelector("#detail-image");
    image.src = game.image;
    image.alt = game.title;

    document.querySelector("#game-overview").textContent = details.overview;
    document.querySelector("#extra-description").textContent = details.extra;

    document.querySelector("#info-title").textContent = game.title;
    document.querySelector("#info-category").textContent = game.category;
    document.querySelector("#info-year").textContent = game.year;
    document.querySelector("#info-developer").textContent = game.developer;

    document.querySelector("#faq-category").textContent = game.category;
    document.querySelector("#faq-year").textContent = game.year;
    document.querySelector("#faq-developer").textContent = game.developer;

    document.querySelector("#game-features").innerHTML = details.features.map(feature => `
        <li>${feature}</li>
    `).join("");
}

// Show or hide the extra game description.
function toggleReadMore() {
    const extraDescription = document.querySelector("#extra-description");

    if (extraDescription.hidden) {
        extraDescription.hidden = false;
        readMore.textContent = "Show Less";
        readMore.setAttribute("aria-expanded", "true");
    } else {
        extraDescription.hidden = true;
        readMore.textContent = "Read More";
        readMore.setAttribute("aria-expanded", "false");
    }
}

// Update the message character count.
function updateCharacterCount() {
    characterCount.textContent = message.value.length;
}

// Display confirmation after form submission.
function submitForm(event) {
    event.preventDefault();

    confirmation.hidden = false;
    contactForm.reset();
    updateCharacterCount();
}

if (themeToggle) {
    themeToggle.addEventListener("click", toggleTheme);
}

if (readMore) {
    readMore.addEventListener("click", toggleReadMore);
}

if (message) {
    message.addEventListener("input", updateCharacterCount);
}

if (contactForm) {
    contactForm.addEventListener("submit", submitForm);
}

renderGames();
renderDetails();