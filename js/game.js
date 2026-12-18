// Game variables
let secretNumber = Math.floor(Math.random() * 20) + 1;
let attempts = 0;
let score = 0;

// Get HTML elements
let guessInput = document.getElementById("guess");
let guessButton = document.getElementById("guessButton");
let restartButton = document.getElementById("restartButton");

let attemptsText = document.getElementById("attempts");
let scoreText = document.getElementById("score");
let message = document.getElementById("message");

// Check the player's guess
function checkGuess() {

    let guess = Number(guessInput.value);

    // Check if the number is valid
    if (!Number.isInteger(guess) || guess < 1 || guess > 20) {
        message.textContent = "Please enter a number between 1 and 20.";
        return;
    }

    attempts++;
    attemptsText.textContent = attempts;

    // Check if the player wins or loses
    if (guess == secretNumber) {

        message.textContent = "Correct! You win!";

        score = 100;
        scoreText.textContent = score;

        guessButton.disabled = true;

    } else if (attempts == 5) {

        message.textContent = "Game over! The number was " + secretNumber;

        guessButton.disabled = true;

    } else if (guess < secretNumber) {

        message.textContent = "Too low! Try again.";

    } else {

        message.textContent = "Too high! Try again.";

    }

    guessInput.value = "";
}

// Restart the game
function restartGame() {

    secretNumber = Math.floor(Math.random() * 20) + 1;

    attempts = 0;
    score = 0;

    attemptsText.textContent = attempts;
    scoreText.textContent = score;

    guessInput.value = "";
    message.textContent = "Good luck!";

    guessButton.disabled = false;
}

// Button events
guessButton.addEventListener("click", checkGuess);
restartButton.addEventListener("click", restartGame);