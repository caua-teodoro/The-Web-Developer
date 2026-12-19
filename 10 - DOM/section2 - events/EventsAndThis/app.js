function randomNumber() {
    return Math.floor(Math.random() * 255) + 0; 
}

function randomColor() {
    const r = randomNumber();
    const g = randomNumber();
    const b = randomNumber();
    return `rgb(${r}, ${g}, ${b})`;
}

const buttons = document.querySelectorAll('button');

const h1s = document.querySelectorAll('h1');

/**
for (let button of buttons) {
    button.addEventListener('click', function () {
        button.style.backgroundColor = randomColor();
    })
}

for (let h1 of h1s) {
    h1.addEventListener(('click'), () => {
        h1.style.backgroundColor = randomColor();
    })
} 
 */


function colorize() {
    this.style.backgroundColor = randomColor();
    this.style.color = randomColor();
}

function addColorize(arr) {
    for (let el of arr) {
        el.addEventListener(('click'), colorize);
    }
}

addColorize(buttons);
addColorize(h1s);