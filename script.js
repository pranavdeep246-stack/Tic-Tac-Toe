const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restart=document.getElementById("restart");
const resetScores = document.getElementById("resetScores");

const xscore=document.getElementById("Xscore");
const oscore=document.getElementById("Oscore");
const draw=document.getElementById("Draws");

let currentPlayer = "X";
let gameActive = true;
let board = ["", "", "", "", "", "", "", "", ""];
let scores = JSON.parse(localStorage.getItem("scores")) || {
    X: 0,
    O: 0,
    Draw: 0
};

function updateScoreboard(){

    xscore.textContent = scores.X;
    oscore.textContent = scores.O;
    draw.textContent = scores.Draw;
}


const winningCombinations = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];



function switchPlayer(){

    currentPlayer = currentPlayer === "X" ? "O" : "X";

    statusText.textContent = `Player ${currentPlayer}'s Turn`;
}


function checkWinner(){

    let roundWon = false;

    for(let combination of winningCombinations){

        const [a,b,c] = combination;

        if(
            board[a] &&
            board[a] === board[b] &&
            board[a] === board[c]
        ){

            roundWon = true;

            cells[a].classList.add("winner");
            cells[b].classList.add("winner");
            cells[c].classList.add("winner");

            break;
        }
    }

    if(roundWon){

        statusText.textContent = `🎉 Player ${currentPlayer} Wins!`;

        scores[currentPlayer]++;
        saveScores();
        updateScoreboard();

        gameActive = false;
        return;
    }

    if(!board.includes("")){

        statusText.textContent = "🤝 It's a Draw!";

        scores.Draw++;
        saveScores();
        updateScoreboard();

        gameActive = false;
        return;
    }

    switchPlayer();
}


function handleCellClick() {

    const index = this.dataset.index;

    if(board[index] !== "" || !gameActive){
        return;
    }

    board[index] = currentPlayer;
    this.textContent = currentPlayer;

    if(currentPlayer === "X"){
        this.classList.add("x");
    } else {
        this.classList.add("o");
    }

    checkWinner();
}

function saveScores(){

    localStorage.setItem("scores", JSON.stringify(scores));
}

function restartGame(){

    board = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameActive = true;

    statusText.textContent = "Player X's Turn";

    cells.forEach(cell => {
        cell.textContent = "";
        cell.classList.remove("x");
        cell.classList.remove("o");
        cell.classList.remove("winner");
    });
}


function resetScoreboard(){

    scores = {
        X: 0,
        O: 0,
        Draw: 0
    };

    localStorage.removeItem("scores");
    restartGame()

    updateScoreboard();
}


updateScoreboard();

cells.forEach(cell => {
    cell.addEventListener("click", handleCellClick);
});

restart.addEventListener("click", restartGame);

resetScores.addEventListener("click", resetScoreboard);


const themeBtn = document.getElementById("themechange");
const themeLink = document.querySelector("link[rel='stylesheet']");

const savedTheme = localStorage.getItem("theme");

if(savedTheme === "light"){
    themeLink.setAttribute("href", "style2.css");
    themeBtn.textContent = "🌙 Dark Mode";
}
else{
    themeLink.setAttribute("href", "style.css");
    themeBtn.textContent = "☀️ Light Mode";
}

themeBtn.addEventListener("click", () => {

    if(themeLink.getAttribute("href") === "style.css"){

        themeLink.setAttribute("href", "style2.css");
        themeBtn.textContent = "🌙 Dark Mode";

        localStorage.setItem("theme", "light");
    }
    else{

        themeLink.setAttribute("href", "style.css");
        themeBtn.textContent = "☀️ Light Mode";

        localStorage.setItem("theme", "dark");
    }

});