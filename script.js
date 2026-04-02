const dictionary = wordsData.trim().split('\n').map(word => word.trim().toUpperCase());
const correctWord = dictionary[Math.floor(Math.random() * dictionary.length)];

console.log("The word is (for testing):", correctWord);

let currentRow = 0;
let currentTile = 0;
let isGameOver = false;

function initBoard() {
    const board = document.getElementById("board");
    for (let r = 0; r < 6; r++) {
        const row = document.createElement("div");
        row.className = "row";
        for (let c = 0; c < 5; c++) {
            const tile = document.createElement("div");
            tile.className = "tile";
            tile.id = "tile-" + r + "-" + c;
            row.appendChild(tile);
        }
        board.appendChild(row);
    }
}

function initKeyboard() {
    const keyboardLayout = [
        ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
        ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
        ["ENTER", "Z", "X", "C", "V", "B", "N", "M", "⌫"]
    ];

    const keyboard = document.getElementById("keyboard");

    keyboardLayout.forEach(rowData => {
        const rowElement = document.createElement("div");
        rowElement.className = "key-row";

        rowData.forEach(keyText => {
            const keyElement = document.createElement("button");
            keyElement.className = "key";
            keyElement.id = "key-" + keyText;
            keyElement.innerText = keyText;

            if (keyText === "ENTER" || keyText === "⌫") {
                keyElement.classList.add("large");
            }

            keyElement.addEventListener("click", () => handleInput(keyText));
            rowElement.appendChild(keyElement);
        });

        keyboard.appendChild(rowElement);
    });
}

function handleInput(key) {
    if (isGameOver) return;

    if (key === "⌫" || key === "BACKSPACE") {
        deleteLetter();
        return;
    }
    if (key === "ENTER") {
        checkGuess();
        return;
    }

    if (/^[A-Z]$/.test(key)) {
        addLetter(key);
    }
}

function addLetter(letter) {
    if (currentTile < 5) {
        const tile = document.getElementById("tile-" + currentRow + "-" + currentTile);
        tile.innerText = letter;
        currentTile++;
    }
}

function deleteLetter() {
    if (currentTile > 0) {
        currentTile--;
        const tile = document.getElementById("tile-" + currentRow + "-" + currentTile);
        tile.innerText = "";
    }
}

function showMessage(msg) {
    const msgBox = document.getElementById("message");

    msgBox.innerText = msg;

    msgBox.classList.add("show");

    setTimeout(() => {
        msgBox.classList.remove("show");
    }, 2000);
}

function checkGuess() {
    if (currentTile < 5) {
        showMessage("The word should contain 5 letters");
        return;
    }

    let guess = "";
    for (let i = 0; i < 5; i++) {
        guess += document.getElementById("tile-" + currentRow + "-" + i).innerText;
    }

    if (!dictionary.includes(guess)) {
        showMessage("Not in word list");
        return;
    }

    let isWin = guess === correctWord;

    let targetLetters = correctWord.split('');
    let guessLetters = guess.split('');

    let tileStatuses = new Array(5).fill('absent');

    // firstly we look for green letters (i.e. the exact match)
    for (let i = 0; i < 5; i++) {
        if (guessLetters[i] === targetLetters[i]) {
            tileStatuses[i] = 'correct';
            targetLetters[i] = null;
        }
    }

    // secondly we look for yellow letters (i.e. the letters in wrong position)
    for (let i = 0; i < 5; i++) {
        if (tileStatuses[i] === 'absent') { // check only if the letter is not green
            let targetIndex = targetLetters.indexOf(guessLetters[i]);
            if (targetIndex !== -1) {
                tileStatuses[i] = 'present';
                targetLetters[targetIndex] = null;
            }
        }
    }

    // apply those colors to keyboard
    for (let i = 0; i < 5; i++) {
        const tile = document.getElementById("tile-" + currentRow + "-" + i);
        const letter = guessLetters[i];
        const keyboardKey = document.getElementById("key-" + letter);
        const status = tileStatuses[i];

        tile.classList.add(status);

        // the coloring priority is green > yellow > gray
        if (status === 'correct') {
            keyboardKey.classList.add("correct");
            keyboardKey.classList.remove("present");
        } else if (status === 'present' && !keyboardKey.classList.contains("correct")) {
            keyboardKey.classList.add("present");
        } else if (status === 'absent' && !keyboardKey.classList.contains("correct") && !keyboardKey.classList.contains("present")) {
            keyboardKey.classList.add("absent");
        }
    }

    currentRow++;
    currentTile = 0;

    if (isWin) {
        showMessage("Wonderful!");
        isGameOver = true;
    } else if (currentRow === 6) {
        showMessage("The word is: " + correctWord);
        isGameOver = true;
    }
}

document.addEventListener("keydown", (e) => {
    const key = e.key.toUpperCase();
    handleInput(key);
});

initBoard();
initKeyboard();