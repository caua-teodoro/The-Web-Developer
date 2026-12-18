const randInt = (min=0, max=100) => (Math.floor(Math.random() * max) + min);

/**
 * 1 time 
setTimeout( () => {
    console.log("Hi there");
}, 3000)
 */

setInterval( () => {
    console.log("Hi there");
    console.log(randInt() + "\n");
}, 3000);
