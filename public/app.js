const ROWS = 6;
const COLUMNS = 7;
const CONNECT = 4;

const boardElement = document.querySelector("#board");
const controlsElement = document.querySelector("#column-controls");
const statusElement = document.querySelector("#status");
const playerOneScoreElement = document.querySelector("#player-one-score");
const playerTwoScoreElement = document.querySelector("#player-two-score");
const newMatchButton = document.querySelector("#new-match");
const cellTemplate = document.querySelector("#cell-template");

let board = createEmptyBoard();
let currentPlayer = 1;
let winner = null;
let scores = [0, 0];

function createEmptyBoard() {
  return Array.from({ length: ROWS }, () => Array(COLUMNS).fill(0));
}

function buildInterface() {
  for (let column = 0; column < COLUMNS; column += 1) {
    const button = document.createElement("button");
    button.className = "column-button";
    button.type = "button";
    button.textContent = "▼";
    button.dataset.column = column;
    button.setAttribute("aria-label", `Drop a piece in column ${column + 1}`);
    controlsElement.append(button);
  }

  for (let row = 0; row < ROWS; row += 1) {
    for (let column = 0; column < COLUMNS; column += 1) {
      const cell = cellTemplate.content.firstElementChild.cloneNode(true);
      cell.dataset.row = row;
      cell.dataset.column = column;
      cell.setAttribute("aria-label", `Row ${row + 1}, column ${column + 1}, empty`);
      boardElement.append(cell);
    }
  }
}

function playColumn(column) {
  if (winner !== null) return;

  const row = findOpenRow(column);
  if (row === -1) return;

  board[row][column] = currentPlayer;
  renderCell(row, column, currentPlayer);

  const winningCells = findWinningCells(row, column, currentPlayer);
  if (winningCells.length === CONNECT) {
    winner = currentPlayer;
    scores[currentPlayer - 1] += 1;
    winningCells.forEach(([winningRow, winningColumn]) => {
      getCell(winningRow, winningColumn).classList.add("winner");
    });
  } else if (board.every((boardRow) => boardRow.every(Boolean))) {
    winner = 0;
  } else {
    currentPlayer = currentPlayer === 1 ? 2 : 1;
  }

  updateInterface();
}

function findOpenRow(column) {
  for (let row = ROWS - 1; row >= 0; row -= 1) {
    if (board[row][column] === 0) return row;
  }
  return -1;
}

function findWinningCells(row, column, player) {
  const directions = [
    [0, 1],
    [1, 0],
    [1, 1],
    [1, -1]
  ];

  for (const [rowStep, columnStep] of directions) {
    const cells = [[row, column]];

    for (const sign of [-1, 1]) {
      let nextRow = row + rowStep * sign;
      let nextColumn = column + columnStep * sign;

      while (
        nextRow >= 0 &&
        nextRow < ROWS &&
        nextColumn >= 0 &&
        nextColumn < COLUMNS &&
        board[nextRow][nextColumn] === player
      ) {
        cells.push([nextRow, nextColumn]);
        nextRow += rowStep * sign;
        nextColumn += columnStep * sign;
      }
    }

    if (cells.length >= CONNECT) return cells.slice(0, CONNECT);
  }

  return [];
}

function renderCell(row, column, player) {
  const cell = getCell(row, column);
  cell.classList.add(`player-${player}`);
  cell.setAttribute("aria-label", `Row ${row + 1}, column ${column + 1}, player ${player}`);
}

function getCell(row, column) {
  return boardElement.querySelector(`[data-row="${row}"][data-column="${column}"]`);
}

function updateInterface() {
  const gameOver = winner !== null;

  statusElement.classList.toggle("game-over", gameOver);
  statusElement.style.setProperty(
    "--turn-color",
    currentPlayer === 1 ? "var(--player-one)" : "var(--player-two)"
  );

  if (winner === 0) {
    statusElement.textContent = "It’s a draw! Start a new round.";
  } else if (winner !== null) {
    statusElement.textContent = `Player ${winner} wins!`;
  } else {
    statusElement.textContent = `Player ${currentPlayer}’s turn`;
  }

  playerOneScoreElement.textContent = scores[0];
  playerTwoScoreElement.textContent = scores[1];

  controlsElement.querySelectorAll("button").forEach((button) => {
    const column = Number(button.dataset.column);
    button.disabled = gameOver || board[0][column] !== 0;
  });
}

function resetRound() {
  board = createEmptyBoard();
  currentPlayer = 1;
  winner = null;

  boardElement.querySelectorAll(".cell").forEach((cell) => {
    cell.className = "cell";
    cell.setAttribute(
      "aria-label",
      `Row ${Number(cell.dataset.row) + 1}, column ${Number(cell.dataset.column) + 1}, empty`
    );
  });

  updateInterface();
}

controlsElement.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-column]");
  if (button) playColumn(Number(button.dataset.column));
});

newMatchButton.addEventListener("click", resetRound);

buildInterface();
updateInterface();
