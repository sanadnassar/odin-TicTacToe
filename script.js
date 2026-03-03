let gameBoard = ['', '', '', '', '', '', '', '', ''];


const grid = document.getElementById("grid");
const reset = document.getElementById("reset");
const buttons = document.querySelectorAll('.grid button');
const statusMessage = document.getElementById("status-message");

let counter = 1;

grid.addEventListener('click', (e) => {
    let choice = e.target.dataset.index;
    if (gameBoard[choice] !== '') return; 
    if (e.target.matches("button")) {
        if (counter % 2 === 1) {
            if (gameBoard[choice] == '') {
                gameBoard[choice] = 'X';
                e.target.textContent = 'X';
            }
        } else {
            if (gameBoard[choice] == '') {
                gameBoard[choice] = 'O';
                e.target.textContent = 'O';
            }
        }
    }
    if (counter > 4) {
        if (gameBoard[0] === gameBoard[1] && gameBoard[1] === gameBoard[2] && gameBoard[0] !== '') {
            let letter = gameBoard[0];
            if (letter === 'X') {
                statusMessage.textContent += "Player 1 has won!";
            } else {
                statusMessage.textContent += "Player 2 has won!";
            }
        } else if (gameBoard[3] === gameBoard[4] && gameBoard[4] === gameBoard[5] && gameBoard[3] !== '') {
            let letter = gameBoard[3];
            if (letter === 'X') {
                statusMessage.textContent += "Player 1 has won!";
            } else {
                statusMessage.textContent += "Player 2 has won!";
            }
        } else if (gameBoard[6] === gameBoard[7] && gameBoard[7] === gameBoard[8] && gameBoard[6] !== '') {
            let letter = gameBoard[6];
            if (letter === 'X') {
                statusMessage.textContent += "Player 1 has won!";
            } else {
                statusMessage.textContent += "Player 2 has won!";
            }
        } else if (gameBoard[0] === gameBoard[3] && gameBoard[3] === gameBoard[6] && gameBoard[0] !== '') {
            let letter = gameBoard[0];
            if (letter === 'X') {
                statusMessage.textContent += "Player 1 has won!";
            } else {
                statusMessage.textContent += "Player 2 has won!";
            }
        } else if (gameBoard[1] === gameBoard[4] && gameBoard[4] === gameBoard[7] && gameBoard[1] !== '') {
            let letter = gameBoard[1];
            if (letter === 'X') {
                statusMessage.textContent += "Player 1 has won!";
            } else {
                statusMessage.textContent += "Player 2 has won!";
            }
        } else if (gameBoard[2] === gameBoard[5] && gameBoard[5] === gameBoard[8] && gameBoard[2] !== '') {
            let letter = gameBoard[2];
            if (letter === 'X') {
                statusMessage.textContent += "Player 1 has won!";
            } else {
                statusMessage.textContent += "Player 2 has won!";
            }
        } else if (gameBoard[0] === gameBoard[4] && gameBoard[4] === gameBoard[8] && gameBoard[0] !== '') {
            let letter = gameBoard[0];
            if (letter === 'X') {
                statusMessage.textContent += "Player 1 has won!";
            } else {
                statusMessage.textContent += "Player 2 has won!";
            }
        } else if (gameBoard[2] === gameBoard[4] && gameBoard[4] === gameBoard[6] && gameBoard[2] !== '') {
            let letter = gameBoard[2];
            if (letter === 'X') {
                statusMessage.textContent += "Player 1 has won!";
            } else {
                statusMessage.textContent += "Player 2 has won!";
            }
        }
    }
    counter++;
})


reset.addEventListener('click', () => {
    gameBoard.fill("");
    counter = 1;
    for (let i = 0; i < 9; i++) {
        buttons[i].textContent = "";
    }
    statusMessage.textContent = '';
})