const container = document.querySelector('.container');
const player = {
    posX: 0,
    posY: 0
};
const l = 25; // width (columns)
const h = 25; // height (rows)
const grid = [];

// Aux Functions
function MakeBlock(x, y, element) {
    return {
        posX: x,
        posY: y,
        element
    };
}

// Build the grid (y = rows, x = columns)
for (let y = 0; y < h; y++) {
    const row = [];
    for (let x = 0; x < l; x++) {
        const blockEl = document.createElement('div');
        blockEl.classList.add('block');
        container.appendChild(blockEl);

        row.push(MakeBlock(x, y, blockEl));
    }
    grid.push(row);
}

// Render player on the grid
function drawPlayer() {
    // Remove player class from all blocks
    document.querySelectorAll('.player').forEach(el => el.classList.remove('player'));

    // Add player class to current coordinates
    const currentBlock = grid[player.posY][player.posX];
    currentBlock.element.classList.add('player');
}

// Handle movement
window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp' && player.posY > 0) player.posY--;
    if (e.key === 'ArrowDown' && player.posY < h - 1) player.posY++;
    if (e.key === 'ArrowLeft' && player.posX > 0) player.posX--;
    if (e.key === 'ArrowRight' && player.posX < l - 1) player.posX++;

    drawPlayer();
});

// Initial render
drawPlayer();