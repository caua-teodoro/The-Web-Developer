/**
 * REDUCE: Executes a reducer function on each element of the array,
 * resulting in a single value
 */

const arr = [3, 5, 7, 9, 11];

console.log(arr.reduce((accumulator, currentValue) => {
    return accumulator + currentValue;
}));