const cells = document.querySelectorAll('.cell');
const overlay = document.getElementById('overlay');
const overlayMessage = document.getElementById('overlayMessage');

let currentPlayer = "X";
let gameActive = true;
let board = ["", "", "", "", "", "", "", "", ""];

const winPatterns = [
    [0,1,2], [3,4,5], [6,7,8],
    [0,3,6], [1,4,7], [2,5,8],
    [0,4,8], [2,4,6]
];

cells.forEach((cell, index) => {
    cell.addEventListener('click', () => handleClick(cell, index));
});

function handleClick(cell, index) {
    if (board[index] !== "" || !gameActive) return;

    board[index] = currentPlayer;
    cell.textContent = currentPlayer;

    if (checkWinner(currentPlayer)) {
        const loser = currentPlayer === "X" ? "O" : "X";
        overlayMessage.textContent =
            `🎉 Player ${currentPlayer} Wins 😎\n💔 Player ${loser} Loses`;
        overlay.classList.remove('hidden');
        gameActive = false;
        return;
    }

    if (isDraw()) {
        overlayMessage.textContent = "😐 It's a Draw!";
        overlay.classList.remove('hidden');
        gameActive = false;
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
}

function checkWinner(player) {
    return winPatterns.some(pattern =>
        pattern.every(index => board[index] === player)
    );
}

function isDraw() {
    return board.every(cell => cell !== "");
}

function resetGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameActive = true;
    overlay.classList.add('hidden');
    cells.forEach(cell => cell.textContent = "");
}
