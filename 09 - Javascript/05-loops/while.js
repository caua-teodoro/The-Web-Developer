let testVal = true;
let number = 20;
let i = 0;

function shoot () {
    return Math.floor((Math.random() * 100) + 1);
}

/*
while (testVal === true) {
    i++;
    let x = shoot()
    console.log(x)
    if (number === x) {
        testVal = false;
    } 
}
*/

do {
    i++;
    x = Math.floor((Math.random() * 100) + 1);
    console.log(x);
} while (x !== number);

console.log(`Times: ${i}`);