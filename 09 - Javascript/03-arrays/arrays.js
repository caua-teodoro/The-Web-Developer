function printArray(arr) {
    console.log(arr)
}

function randomArray (x) {
    let l = 0;
    let arr = [];

    while (l < x) {
        let add = Math.floor(Math.random() * 100) + 1;
        arr.push(add)
        l++
    }
    
    return arr
}

let arr = [8, 3, 1]
const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

let m = [
    [1, 0, 1],
    [0, 1, 0],
    [2, 1, 0]]

printArray(arr)
printArray(m)
// arrSorted = arr.toSorted()
// printArray(arrSorted)
arr.push(4) // add to end
arr.push(13)
printArray(arr)
arr.pop() // remove from end
printArray(arr)

// Shift - Remove from start && Unshift - Add to Start

console.log(arr.length)

// let num = Math.floor(Math.random() * 100) + 1;
// console.log(num)
console.log()

let randomArr = randomArray(44);
printArray(randomArr)
console.log()