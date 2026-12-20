/**
 * CALLBACK
 */


// setTimeout(() => {
//     console.log("RED");
// }, 2000);

// setTimeout(() => {
//     console.log("ORANGE");
// }, 2000);

// NESTING
/**
 * The second function only runs after the first function runs.
 * 
 * Nested callbacks for sequential operations mean passing
 *  a function as a callback inside another function so
 *  that step B only runs after step A finishes—which quickly
 *  creates the "pyramid of doom" (callback hell) as steps pile up.
 */

// setTimeout(() => {
//     console.log("RED");
//     setTimeout(() => {
//         console.log("ORANGE");
//         setTimeout(() => {
//             console.log("YELLOW");
//             setTimeout(() => {
//                 console.log("GREEN");
//             }, 2000)
//         }, 2000);
//     }, 2000);
// }, 2000);

const delayedColorChange = (newColor, delay, doNext) => {
    setTimeout(() => {
        console.log(newColor);
        doNext && doNext();
    }, delay);
}

// Runs all timers immediately at once (prints together, out of order, after 2s).
// delayedColorChange("RED", 2000,
//     delayedColorChange("ORANGE", 2000, 
//         delayedColorChange("YELLOW", 2000, )
//     )
// )


// Wraps each call in a function, so each timer waits for the previous one to finish (prints in order, 2s apart).
delayedColorChange("RED", 2000, () => {
    delayedColorChange("ORANGE", 2000, () => {
        delayedColorChange("YELLOW", 2000, () => {
            delayedColorChange("GREEN", 2000, () => {
                delayedColorChange("BLUE", 2000, () => {
                })
            })
        })
    })
})

// Rule of thumb: fn() runs now; () => fn() runs later.
