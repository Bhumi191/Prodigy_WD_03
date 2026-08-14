/* =========================================
   GAME SETTINGS
========================================= */

const cells = document.querySelectorAll(".cell");

const restartBtn = document.getElementById("restartBtn");
const resetScoreBtn = document.getElementById("resetScoreBtn");

const turnText = document.getElementById("turnText");

const playerXCard = document.getElementById("playerXCard");
const playerOCard = document.getElementById("playerOCard");

const playerOName = document.getElementById("playerOName");
const scoreOName = document.getElementById("scoreOName");

const scoreXElement = document.getElementById("scoreX");
const scoreOElement = document.getElementById("scoreO");
const scoreDrawElement = document.getElementById("scoreDraw");

const winningMessage = document.getElementById("winningMessage");
const winningText = document.getElementById("winningText");

const winLine = document.getElementById("winLine");

const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const modalMessage = document.getElementById("modalMessage");
const modalButton = document.getElementById("modalButton");

const modeButtons = document.querySelectorAll(".mode-btn");


/* =========================================
   GAME STATE
========================================= */

let board = ["", "", "", "", "", "", "", ""];

let currentPlayer = "X";

let gameActive = true;

let gameMode = "friend";

let scores = {
    X: 0,
    O: 0,
    draw: 0
};


/* =========================================
   WINNING COMBINATIONS
========================================= */

const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],
    [2, 4, 6]
];


/* =========================================
   WIN LINE POSITIONS
========================================= */

const linePositions = {

    "0,1,2": {
        left: "7%",
        top: "16.6%",
        width: "86%",
        rotate: "0deg"
    },

    "3,4,5": {
        left: "7%",
        top: "50%",
        width: "86%",
        rotate: "0deg"
    },

    "6,7,8": {
        left: "7%",
        top: "83.4%",
        width: "86%",
        rotate: "0deg"
    },

    "0,3,6": {
        left: "16.6%",
        top: "7%",
        width: "86%",
        rotate: "90deg"
    },

    "1,4,7": {
        left: "50%",
        top: "7%",
        width: "86%",
        rotate: "90deg"
    },

    "2,5,8": {
        left: "83.4%",
        top: "7%",
        width: "86%",
        rotate: "90deg"
    },

    "0,4,8": {
        left: "7%",
        top: "7%",
        width: "122%",
        rotate: "45deg"
    },

    "2,4,6": {
        left: "93%",
        top: "7%",
        width: "122%",
        rotate: "135deg"
    }
};


/* =========================================
   CELL CLICK
========================================= */

cells.forEach(cell => {

    cell.addEventListener("click", () => {

        const index = Number(cell.dataset.index);

        if (!gameActive || board[index] !== "") {
            return;
        }

        if (gameMode === "ai" && currentPlayer === "O") {
            return;
        }

        makeMove(index, currentPlayer);

    });

});


/* =========================================
   MAKE MOVE
========================================= */

function makeMove(index, player) {

    if (!gameActive || board[index] !== "") {
        return;
    }

    board[index] = player;

    renderBoard();

    const result = checkGame();

    if (result) {
        finishGame(result);
        return;
    }

    switchPlayer();

    if (gameMode === "ai" && currentPlayer === "O" && gameActive) {

        updateTurnUI();

        setTimeout(() => {
            makeAIMove();
        }, 550);
    }
}


/* =========================================
   RENDER BOARD
========================================= */

function renderBoard() {

    cells.forEach((cell, index) => {

        cell.classList.remove("x", "o");

        cell.classList.toggle(
            "filled",
            board[index] !== ""
        );

        if (board[index] === "X") {
            cell.classList.add("x");
        }

        if (board[index] === "O") {
            cell.classList.add("o");
        }

    });
}


/* =========================================
   SWITCH PLAYER
========================================= */

function switchPlayer() {

    currentPlayer =
        currentPlayer === "X"
            ? "O"
            : "X";

    updateTurnUI();
}


/* =========================================
   UPDATE TURN UI
========================================= */

function updateTurnUI() {

    turnText.textContent =
        `${currentPlayer}'s turn`;

    playerXCard.classList.toggle(
        "active-player",
        currentPlayer === "X"
    );

    playerOCard.classList.toggle(
        "active-player",
        currentPlayer === "O"
    );

    document.querySelector(".turn-dot").style.background =
        currentPlayer === "X"
            ? "#e99aaa"
            : "#81719b";
}


/* =========================================
   CHECK GAME
========================================= */

function checkGame() {

    for (const combination of winningCombinations) {

        const [a, b, c] = combination;

        if (
            board[a] &&
            board[a] === board[b] &&
            board[a] === board[c]
        ) {

            return {
                type: "win",
                player: board[a],
                combination
            };

        }
    }


    if (!board.includes("")) {

        return {
            type: "draw"
        };

    }


    return null;
}


/* =========================================
   FINISH GAME
========================================= */

function finishGame(result) {

    gameActive = false;

    if (result.type === "win") {

        const winner = result.player;

        scores[winner]++;

        updateScores();

        showWinningLine(result.combination);

        winningText.textContent =
            gameMode === "ai" && winner === "X"
                ? "You got three in a row!"
                : `${winner} wins the round!`;

        winningMessage.classList.add("show");

        setTimeout(() => {

            if (gameMode === "ai" && winner === "X") {

                showModal(
                    "You Won!",
                    "That was such a lovely move."
                );

            } else if (gameMode === "ai" && winner === "O") {

                showModal(
                    "The AI Won",
                    "Good game. Try another round!"
                );

            } else {

                showModal(
                    `${winner} Wins!`,
                    "Beautifully played."
                );

            }

            createConfetti();

        }, 650);

    } else {

        scores.draw++;

        updateScores();

        winningText.textContent =
            "It's a draw!";

        winningMessage.classList.add("show");

        setTimeout(() => {

            showModal(
                "It's a Draw!",
                "So close! Ready for another round?"
            );

        }, 500);
    }
}


/* =========================================
   WINNING LINE
========================================= */

function showWinningLine(combination) {

    const key = combination.join(",");

    const position = linePositions[key];

    if (!position) {
        return;
    }

    winLine.style.left = position.left;
    winLine.style.top = position.top;
    winLine.style.width = position.width;
    winLine.style.transform =
        `rotate(${position.rotate})`;

    winLine.classList.remove("show");

    void winLine.offsetWidth;

    winLine.classList.add("show");
}


/* =========================================
   UPDATE SCORES
========================================= */

function updateScores() {

    scoreXElement.textContent = scores.X;
    scoreOElement.textContent = scores.O;
    scoreDrawElement.textContent = scores.draw;
}


/* =========================================
   RESTART GAME
========================================= */

function restartGame() {

    board = ["", "", "", "", "", "", "", ""];

    currentPlayer = "X";

    gameActive = true;

    winningMessage.classList.remove("show");

    winLine.classList.remove("show");

    modal.classList.remove("show");

    renderBoard();

    updateTurnUI();
}


/* =========================================
   RESET SCORE
========================================= */

resetScoreBtn.addEventListener("click", () => {

    scores = {
        X: 0,
        O: 0,
        draw: 0
    };

    updateScores();

    restartGame();

});


restartBtn.addEventListener(
    "click",
    restartGame
);


/* =========================================
   MODES
========================================= */

modeButtons.forEach(button => {

    button.addEventListener("click", () => {

        modeButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        gameMode = button.dataset.mode;

        if (gameMode === "ai") {

            playerOName.textContent = "AI";
            scoreOName.textContent = "AI";

        } else {

            playerOName.textContent = "Friend";
            scoreOName.textContent = "FRIEND";

        }

        restartGame();

    });

});


/* =========================================
   MODAL
========================================= */

function showModal(title, message) {

    modalTitle.textContent = title;

    modalMessage.textContent = message;

    modal.classList.add("show");
}


modalButton.addEventListener(
    "click",
    restartGame
);


/* =========================================
   AI
   Minimax-based unbeatable opponent
========================================= */

function makeAIMove() {

    if (!gameActive) {
        return;
    }

    const availableMoves = board
        .map((value, index) =>
            value === "" ? index : null
        )
        .filter(index => index !== null);


    if (availableMoves.length === 0) {
        return;
    }


    /*
        Small delay + imperfect choice at the
        beginning makes the AI feel natural.
    */

    let bestMove;


    if (availableMoves.length >= 7) {

        const preferred =
            [4, 0, 2, 6, 8];

        bestMove =
            preferred.find(
                index => board[index] === ""
            );

    } else {

        let bestScore = -Infinity;

        for (const move of availableMoves) {

            board[move] = "O";

            const score =
                minimax(
                    board,
                    0,
                    false
                );

            board[move] = "";

            if (score > bestScore) {

                bestScore = score;
                bestMove = move;

            }
        }
    }


    makeMove(bestMove, "O");
}


/* =========================================
   MINIMAX
========================================= */

function minimax(
    position,
    depth,
    isMaximizing
) {

    const result =
        getMinimaxResult(position);

    if (result !== null) {
        return result;
    }


    if (isMaximizing) {

        let bestScore = -Infinity;

        for (let i = 0; i < 9; i++) {

            if (position[i] === "") {

                position[i] = "O";

                const score =
                    minimax(
                        position,
                        depth + 1,
                        false
                    );

                position[i] = "";

                bestScore =
                    Math.max(
                        bestScore,
                        score - depth * 0.01
                    );
            }
        }

        return bestScore;

    } else {

        let bestScore = Infinity;

        for (let i = 0; i < 9; i++) {

            if (position[i] === "") {

                position[i] = "X";

                const score =
                    minimax(
                        position,
                        depth + 1,
                        true
                    );

                position[i] = "";

                bestScore =
                    Math.min(
                        bestScore,
                        score + depth * 0.01
                    );
            }
        }

        return bestScore;
    }
}


/* =========================================
   MINIMAX RESULT
========================================= */

function getMinimaxResult(position) {

    for (const combination of winningCombinations) {

        const [a, b, c] = combination;

        if (
            position[a] &&
            position[a] === position[b] &&
            position[a] === position[c]
        ) {

            if (position[a] === "O") {
                return 10;
            }

            if (position[a] === "X") {
                return -10;
            }
        }
    }


    if (!position.includes("")) {
        return 0;
    }


    return null;
}


/* =========================================
   CONFETTI
========================================= */

function createConfetti() {

    const pieces = 35;

    for (let i = 0; i < pieces; i++) {

        const piece =
            document.createElement("div");

        piece.classList.add("confetti");

        piece.style.left =
            `${Math.random() * 100}%`;

        piece.style.animationDelay =
            `${Math.random() * 0.7}s`;

        piece.style.background =
            [
                "#e99aaa",
                "#d7c8e5",
                "#cbd8ca",
                "#f1c9d4",
                "#dba7b8"
            ][
                Math.floor(
                    Math.random() * 5
                )
            ];

        piece.style.transform =
            `rotate(${Math.random() * 360}deg)`;

        document.body.appendChild(piece);

        setTimeout(() => {
            piece.remove();
        }, 3300);
    }
}


/* =========================================
   INITIALIZE
========================================= */

updateTurnUI();

updateScores();

renderBoard();