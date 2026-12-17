// FOR EACH
function fillRandomArray(min, max, len) {
    let arr = [];
    
    for(let i = 0; i < len; i++) {
        let x = Math.floor(Math.random() * max) + min;
        arr.push(x)
    }

    return arr;
}

function print(element) {
    console.log(element)
}

const arr = fillRandomArray(1, 50, 5);
//console.log(arr);
//arr.forEach(print);

arr.forEach(function (el) {
    if (el % 2 === 0) {
        console.log(el + " is even."); 
    } else {
        console.log(el + " is odd.")
    }
})
