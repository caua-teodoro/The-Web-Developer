/*
HIGHER ORDER FUNCTIONS

functions that operate on/with other functions;
They can:
    - Accept other functions as arguments
    - Return a function
 */

function callTwice(func) {
    func()
    func()
}

/*
function greet() {
    console.log("Hi, how are you doing?")
}
*/

const greet = function() {
    console.log("Hi, how are you doing?")
}

function makeMysteryFunction() {
    const rand = Math.random();
    if(rand > 0.5) {
        return function() {
            console.log("Congrats, you are the champion my friend")
        }
    } else {
        return function() {
            console.log("bad news! you are out")
        }
    }
}

// Factory function
function makeBetweenFunc(min, max) {
    return function(num) {
        return num >= min && num <= max
    }
}



callTwice(greet)
const funcMyst = makeMysteryFunction()
funcMyst()
