const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restart=document.getElementById("restart");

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



