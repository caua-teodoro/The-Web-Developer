/**
 * ARROW FUNCTIONS:
 */

/**
 const square = function (x) {
    return x * x;
}
 */

const square = (x) => {
    return x * x;
}
const add = (x, y) => {return x + y};

/**
const rollDie = () => {
    return Math.floor(Math.random() * 6) + 1;
}
 */

// Implicity Return

const rollDie = () => (Math.floor(Math.random() * 6) + 1);


console.log(rollDie())
