/**
 * EVERY AND SOME RETURN BOOLEAN
 */

function fillRandomArray(min, max, len) {
    let arr = [];

    for (let i = 0; i < len; i++) {
        let x = Math.floor(Math.random() * max) + min;
        arr.push(x)
    }

    return arr;
}

const scores = fillRandomArray(0, 100, 40);

console.log("Test Scores: \n\t" + scores + " \n");

console.log(scores.every( (score) => (score >= 75)));
console.log(scores.some( (score) => (score >= 75)));

