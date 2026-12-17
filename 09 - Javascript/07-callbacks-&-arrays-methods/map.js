function fillRandomArray(min, max, len) {
    let arr = [];

    for (let i = 0; i < len; i++) {
        let x = Math.floor(Math.random() * max) + min;
        arr.push(x)
    }

    return arr;
}

/**
 * MAP: Creates a new array with the results of calling a callback on every element
 * in the array
 */

const arr = fillRandomArray(0, 10, 8);
console.log(arr);

const arrSquare = arr.map(function (el) {
    return el * el;
})

console.log(arrSquare);

const foods = ['Pizza', 'Bolonhesa', 'sushi', 'churrasco', 'açaí'];

const fullNames = [{ first: 'Albus', last: 'Dumbledore' }, { first: 'Harry', last: 'Potter' }, { first: 'Hermione', last: 'Granger' }, { first: 'Ron', last: 'Weasley' }, { first: 'Rubeus', last: 'Hagrid' }, { first: 'Minerva', last: 'McGonagall' }, { first: 'Severus', last: 'Snape' }];

const caps = foods.map(function (el) {
    return el.toUpperCase();
})

// ARROW FUNCTION
const fullNameConcat = fullNames.map( (el) => {
    let fullName = el.first + " " + el.last;
    return fullName.toUpperCase();
})

console.log(caps);

for (let name of fullNameConcat) {
    console.log(name);
}

