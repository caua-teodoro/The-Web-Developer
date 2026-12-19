function randomNumber() {
    return Math.floor(Math.random() * 255) + 0; 
}

function randomColor() {
    const r = randomNumber();
    const g = randomNumber();
    const b = randomNumber();
    return `rgb(${r}, ${g}, ${b})`;
}

const btn = document.querySelector('button');
btn.addEventListener('click', () => {
    const color = randomColor()
    document.body.style.backgroundColor = color;
    document.querySelector("h1").innerText = color;
})