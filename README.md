# Game Library

## Theme

Game Library is a responsive website that introduces eight video games. Users can explore game information and save their favourite games.

## Features

- Responsive Bootstrap 6 layout
- Shared navigation bar and footer
- Eight dynamically generated game cards
- Dark mode and light mode toggle
- Save and remove favourite games
- Saved items counter
- Individual game details
- Read More and Show Less
- FAQ accordion
- Contact form validation
- Live character counter
- Form confirmation message

## Image Credits

- Detroit: Become Human — https://www.playstation.com/en-ca/games/detroit-become-human/
- Elden Ring — https://en.bandainamcoent.eu/elden-ring/elden-ring-tarnished-edition
- Death Stranding — https://blog.playstation.com/2019/07/20/death-stranding-hideo-kojima-reveals-cover-art-more-at-sdcc/
- Cyberpunk 2077 — https://www.mobygames.com/game/128136/cyberpunk-2077/covers/
- Sekiro: Shadows Die Twice — https://www.mobygames.com/game/113492/sekiro-shadows-die-twice/covers/
- Final Fantasy XV — https://www.square-enix-games.com/en_US/news/final-fantasy-xv-packaging-art-for-the-west
- Cairn — https://www.playstation.com/en-ca/games/cairn/
- No Man's Sky — https://www.nomanssky.com/press/
- Homepage Banner — Original source unknown.

The links above are artwork reference pages. The original download URLs are unavailable.


const parameters = new URLSearchParams(window.location.search);
const gameId = Number(parameters.get("id"));
const game = games.find(item => item.id === gameId) || games[0];
const details = gameDetails[game.id - 1];

This part was analyzed using AI, and it basically just figures out which game the user clicked on and guides them. AI just helped tidy up the initial code.
