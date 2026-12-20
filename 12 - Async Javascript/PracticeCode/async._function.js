/**
 * ASYNC FUNCTIONS
 * A newer and cleaner sintax for working with async code!
 * Syntax "Makeup" for promises
 * 
 * - Async functions always return a promise.
 * - If the function returns a value, the promise will resovedl with that value
 * - if the function throws an exception, the promise will be rejected
 */

async function hello() {
}

let num = 6;

const sing = async () => {
    try {
        if (num < 5) {
            throw "Error... Lol" // REJECTED PROMISE
        }
        return 'LOL LOL'        // RESOLVED PROMISE

    } catch {
        return 'ERROR'
    }
    
}

sing()
    .then((data) => {
        console.log("Promise RESOLVED WITH: " + data);
    })
    .catch((data) => {
        console.log("Promise REJECTED WITH:" + data);
    })


const login = async (username, password) => {
    if (!username || !password) throw 'Missing Credentials';
    if (password === 'pass123') return 'Welcome';
    throw 'Invalid Password';
}

login('killbe', 'pass123')
    .then(() => {
        console.log('LOGGED IN');
    })
    .catch((data) => {
        console.log('ERROR');
        console.log(data);
    })