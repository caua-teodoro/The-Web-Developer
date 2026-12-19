const p1Display = document.querySelector("#p1Display");
const p2Display = document.querySelector("#p2Display");
const p1Button = document.querySelector("#p1Button");
const p2Button = document.querySelector("#p2Button");
const resetButton = document.querySelector("#reset");
const winningScoreSelect = document.querySelector("#score-select");
const gameStatus = document.querySelector("#gameStatus");

let p1Score = 0;
let p2Score = 0;
let winningScore = 3;
let isGameOver = false;

function verifyWinner(score) {
    return score === winningScore;
}

function endGame() {
    isGameOver = true;
    p1Button.setAttribute('disabled', '');
    p2Button.setAttribute('disabled', '');
}

function restartGame() {
    isGameOver = false;
    p1Button.removeAttribute('disabled');
    p2Button.removeAttribute('disabled');
    gameStatus.textContent = `Primeiro a ${winningScore}`;
    gameStatus.classList.remove('is-winner');
    p1Display.classList.remove('has-text-success', 'has-text-danger');
    p2Display.classList.remove('has-text-success', 'has-text-danger');
}

p1Button.addEventListener('click', function(e) {
    p1Score += 1;

    if (verifyWinner(p1Score)) {
        endGame();
        gameStatus.textContent = 'Jogador 1 venceu!';
        gameStatus.classList.add('is-winner');
        p1Display.classList.add('has-text-success');
        p2Display.classList.add('has-text-danger');
    }

    p1Display.innerText = p1Score;
});

p2Button.addEventListener('click', function(e) {
    p2Score += 1;

    if (verifyWinner(p2Score)) {
        endGame();
        gameStatus.textContent = 'Jogador 2 venceu!';
        gameStatus.classList.add('is-winner');
        p2Display.classList.add('has-text-success');
        p1Display.classList.add('has-text-danger');
    }

    p2Display.innerText = p2Score;
    
});

resetButton.addEventListener('click', function(e) {
    p1Score = 0;
    p2Score = 0;

    p1Display.innerText = p1Score;
    p2Display.innerText = p2Score;

    restartGame();
});

winningScoreSelect.addEventListener('change', function(e) {
    winningScore = Number(e.target.value);
    restartGame();
});

restartGame();