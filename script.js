const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const resetBtn = document.getElementById("resetBtn");
const modeBtn = document.getElementById("modeBtn");
const themeBtn = document.getElementById("themeBtn");
const line = document.querySelector(".line");

const clickSound = document.getElementById("clickSound");
const winSound = document.getElementById("winSound");
const drawSound = document.getElementById("drawSound");

let board = ["","","","","","","","",""];
let currentPlayer = "X";
let gameActive = true;
let singlePlayer = true;

let xScore = 0, oScore = 0, drawScore = 0;

const winConditions = [
    [0,1,2], [3,4,5], [6,7,8],
    [0,3,6], [1,4,7], [2,5,8],
    [0,4,8], [2,4,6]
];

cells.forEach(cell => cell.addEventListener("click", cellClicked));
resetBtn.addEventListener("click", resetGame);

modeBtn.onclick = () => {
    singlePlayer = !singlePlayer;
    modeBtn.textContent = singlePlayer ? "Single Player" : "Two Player";
    resetGame();
};

themeBtn.onclick = () => {
    document.body.classList.toggle("light");
    themeBtn.textContent = document.body.classList.contains("light")
        ? "🌙 Dark Mode" : "☀️ Light Mode";
};

function cellClicked() {
    const index = this.dataset.index;
    if (board[index] || !gameActive) return;

    makeMove(index, currentPlayer);

    if (singlePlayer && gameActive && currentPlayer === "O") {
        setTimeout(aiMove, 500);
    }
}

function makeMove(index, player) {
    board[index] = player;
    cells[index].textContent = player;
    cells[index].classList.add("filled");
    clickSound.play();
    checkResult();
}

function aiMove() {
    const empty = board.map((v,i)=>v===""?i:null).filter(v=>v!==null);
    makeMove(empty[Math.floor(Math.random()*empty.length)], "O");
}

function checkResult() {
    for (let cond of winConditions) {
        const [a,b,c] = cond;
        if (board[a] && board[a]===board[b] && board[a]===board[c]) {
            gameActive = false;
            statusText.textContent = `Player ${currentPlayer} Wins! 🎉`;
            winSound.play();
            cells[a].classList.add("win");
            cells[b].classList.add("win");
            cells[c].classList.add("win");
            line.classList.add("show");
            currentPlayer==="X"?xScore++:oScore++;
            updateScore();
            return;
        }
    }

    if (!board.includes("")) {
        gameActive = false;
        statusText.textContent = "It's a Draw 🤝";
        drawSound.play();
        drawScore++;
        updateScore();
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = `Player ${currentPlayer}'s Turn`;
}

function updateScore() {
    document.getElementById("xScore").textContent = xScore;
    document.getElementById("oScore").textContent = oScore;
    document.getElementById("drawScore").textContent = drawScore;
}

function resetGame() {
    board = ["","","","","","","","",""];
    gameActive = true;
    currentPlayer = "X";
    statusText.textContent = "Player X's Turn";
    line.classList.remove("show");

    cells.forEach(cell => {
        cell.textContent = "";
        cell.classList.remove("filled","win");
    });
}
