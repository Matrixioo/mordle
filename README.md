# Mordle (Wordle Clone)

An implementation of the popular game **Wordle**, built with vanilla JavaScript, HTML, and CSS. The project is focused on replicating the core logic of the original game.

## Features
- **Advanced checking algorithm:** Accurate handling of repeating letters (two-pass algorithm). If the target word has only one "R" but you guess a word with three, the game will highlight only the correct one, preventing player confusion.
- **Fully offline:** All words are stored locally in the `words.js` file. The game works entirely without an internet connection.
- **Responsive UI:** A dynamic virtual keyboard that updates colors based on your progress, alongside the classic 6x5 grid.
- **Interactive notifications:** Non-intrusive Toast messages that appear smoothly without shifting the game board layout.

## Tech Stack
- **HTML5 & CSS3:** Grid layout and UI styling.
- **JavaScript (Vanilla):** Core game logic, array manipulation, and DOM interactions.

## How to play
1. Clone the repository or download the source files.
2. Open the `index.html` file in any modern web browser.
3. Good luck guessing the word!