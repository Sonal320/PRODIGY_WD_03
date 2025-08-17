const boardElement = document.getElementById("board");
const statusElement = document.getElementById("status");

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = false;
let vsAI = false;

const winningLines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], 
  [0, 3, 6], [1, 4, 7], [2, 5, 8], 
  [0, 4, 8], [2, 4, 6]             
];

function setMode(mode) {
  vsAI = (mode === "ai");
  resetGame();
  gameActive = true;
  statusElement.textContent = vsAI ? "You (X) vs AI (O)" : "2 Player Mode: X's turn";
}

function drawBoard() {
  boardElement.innerHTML = "";
  for (let i = 0; i < 9; i++) {
    const cell = document.createElement("div");
    cell.className = "cell";
    cell.textContent = board[i];
    cell.addEventListener("click", () => playerMove(i));
    boardElement.appendChild(cell);
  }
}

function playerMove(index) {
  if (!gameActive || board[index] !== "") return;

  board[index] = currentPlayer;
  drawBoard();

  if (checkWinner(currentPlayer)) {
    // BIGGER emoji here with span
    statusElement.innerHTML = `${currentPlayer} wins! <span class="emoji">🎉🎉🎉🎉</span>`;
    gameActive = false;
    celebrateWin();
    return;
  }

  if (boardFull()) {
    statusElement.textContent = "It's a draw!";
    gameActive = false;
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";

  if (vsAI && currentPlayer === "O") {
    setTimeout(aiMove, 500);
  } else {
    statusElement.textContent = `${currentPlayer}'s turn`;
  }
}

function checkWinner(player) {
  return winningLines.some(line => line.every(index => board[index] === player));
}

function boardFull() {
  return board.every(cell => cell !== "");
}

function aiMove() {
  const emptyCells = board.map((val, i) => val === "" ? i : null).filter(i => i !== null);
  const randomMove = emptyCells[Math.floor(Math.random() * emptyCells.length)];
  playerMove(randomMove);
}

function resetGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameActive = true;
  drawBoard();
  statusElement.textContent = vsAI ? "You (X) vs AI (O)" : "2 Player Mode: X's turn";
}

function celebrateWin() {
  boardElement.classList.add("board-win");
  setTimeout(() => {
    boardElement.classList.remove("board-win");
  }, 3000);
}

drawBoard();
