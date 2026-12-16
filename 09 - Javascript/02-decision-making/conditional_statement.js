function isEven(num) {
    if (num % 2 === 0) {
        console.log("even")
    } else {
        console.log("odd")
    }
}

function getColor(text) {

    if (text === "stop") {
        console.log("RED")
    } else if (text === "slow") {
        console.log("YELLOW")
    } else if (text === "go") {
        console.log("GREEN")
    } else {
        console.log("IDK")
    }
}

function xIsGreaterThan(x, y, z) {
    if ((x > y && y >= z) || (x > z && z >= y)) {
        return true
    }

    return false
}

isEven(7)
getColor("go")
console.log(xIsGreaterThan(8, 6, 7))

const text = 'hello world';
if (!text.includes('bye')) {
    console.log('Substring not found');
}

// Switch
let input = "d";
switch (input) {
    case "w":
        console.log("UP")
        break;
    case "s":
        console.log("DOWN")
        break;
    default:
        console.log("Not found")
}
