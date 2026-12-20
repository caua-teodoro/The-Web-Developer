/**
 * THE CALL STACK -> LAST IN FIRST OUT (LIFO)
 * The mechanism the JS interpreter uses to keep track of its place in a script that calls
 * multiple functions.
 * 
 * How JS "Knows" what function is currently being run and what functions are called from
 * within that function, etc.
 */

const multiply = (x, y) => (x * y);

const square = (x) => (multiply(x, x));

const isRightTriangle = (a, b, c) => (square(a) + square(b) === square(c));

// console.log(isRightTriangle(3, 4, 5));

/**
 * why learn promises ?
 * 
 * Javascript IS SINGLE THREADED
 *  > At any given point in time, that single JS thread is running at most one line of JS code.
 */

console.log("Sending request to server!"); // runs

setTimeout(() => {
    console.log("Here is your data from the server...")
}, 3000);

// Why this not stopped everything? the broweser does the work (C++ or C);
/**
 * JS call stack recognizes these web API functions and passes them off to the browser
 * to take care of
 * 
 * Once the browser finishes those tasks, they return and are pushed onto the stack as a callback;
 */

console.log("END OF FILE.") // runs