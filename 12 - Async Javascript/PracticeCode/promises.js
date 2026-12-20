/**
 * ENTER PROMISES
 * A Promise is an object representing the eventual completion or failure
 *  of an asynchronous operation
 */

// THE PROMISE VERSION 
const fakeRequestPromise = (url) => {
    return new Promise((resolve, reject) => {
        const delay = Math.floor(Math.random() * (4500)) + 500;
        setTimeout(() => {
            if (delay > 4000) {
                reject('Connection Timeout :(')
            } else {
                resolve(`Here is your fake data from ${url}`)
            }
        }, delay);
    });
}

/**
 * A Promise is a returned object to which you attach callbacks, instead of passing callbacks into
 * function
 * RESOLVE x REJECT
 */

// const request = fakeRequestPromise('yelp.com/api/coffee');
// request
//     .then(() => {
//         console.log("Promise Resolved.")
//         console.log("IT WORKED.")
//     })
//     .catch(() => {
//         console.log("Promise Rejected.")
//         console.log("oh no, error")
//     })

// NESTED YET
// fakeRequestPromise('yelp.com/api/coffee/page1')
//     .then(() => {
//         console.log("Promise Resolved.");
//         console.log("IT WORKED - PAGE 1");

//         fakeRequestPromise('yelp.com/api/coffee/page2')
//             .then(() => {
//                 console.log("Promise Resolved.");
//                 console.log("IT WORKED - PAGE 2");

//                 fakeRequestPromise('yelp.com/api/coffee/page3')
//                     .then(() => {
//                         console.log("Promise Resolved.");
//                         console.log("IT WORKED - PAGE 3");
//                     })
//                     .catch(() => {
//                         console.log("Promise Rejected.");
//                         console.log("oh no, error");
//                     })

//             })
//             .catch(() => {
//                 console.log("Promise Rejected.");
//                 console.log("oh no, error");
//             })
//     })
//     .catch(() => {
//         console.log("Promise Rejected.");
//         console.log("oh no, error");
//     })

console.log("\n-----------------------------------\n");

console.log("The magic part of promises\n");

fakeRequestPromise('yelp.com/api/coffee/page1')
    .then((data) => {
        console.log("Promise Resolved.");
        console.log("IT WORKED - PAGE 1");
        console.log(data);
        return fakeRequestPromise('yelp.com/api/coffee/page2')
    })
    .then(() => {
        console.log("Promise Resolved.");
        console.log("IT WORKED - PAGE 2");

        return fakeRequestPromise('yelp.com/api/coffee/page3')
    })
    .then(() => {
        console.log("Promise Resolved.");
        console.log("IT WORKED - PAGE 3");
    })
    .catch(() => {
        console.log("Promise Rejected.");
        console.log("oh no, error");
    })