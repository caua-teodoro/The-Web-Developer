/**
 * FILTER: Creates a new array with all elements that pass the test implemented
 *  by the provided function
 */

function fillRandomArray(min, max, len) {
    let arr = [];

    for (let i = 0; i < len; i++) {
        let x = Math.floor(Math.random() * max) + min;
        arr.push(x)
    }

    return arr;
}

arr = fillRandomArray(0, 100, 50);
console.log(arr);

// Odd numbers
console.log(arr.filter((n) => {
    return n % 2 === 1;
}))

// numbers > 50
console.log(arr.filter((n) => {
    return n > 50;
}))

/**
console.log(arr.filter((n) => {
    return n > 50;
}).filter((n) => { // Filter doesn't apply so use map
    return n * 2;
}))
 */

console.log(arr.filter((n) => {
    return n > 50;
}).map((n) => { 
    return n * 2;
}))