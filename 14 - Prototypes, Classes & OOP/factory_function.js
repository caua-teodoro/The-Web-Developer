/**
 * FACTORY FUNCTION
 */

// What is a factory function?
//  A factory function is a function that returns an object.
//  It is a way to create multiple instances of similar objects without using classes
//  or constructors.
// 
//  Factory functions can be used to encapsulate logic and create objects with
//  specific properties and methods.

function hex(r, g, b) {
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

function rgb(r, g, b) {
    return `rgb(${r}, ${g}, ${b})`;
}

// console.log(hex(255, 0, 0)); // #ff0000
// console.log(hex(0, 255, 0)); // #00ff00
// console.log(hex(0, 0, 255)); // #0000ff

// console.log(rgb(255, 0, 0)); // rgb(255, 0, 0)
// console.log(rgb(0, 255, 0)); // rgb(0, 255, 0)
// console.log(rgb(0, 0, 255)); // rgb(0, 0, 255)

function makeColor(r, g, b) {
    const color = {};
    color.r = r;
    color.g = g;
    color.b = b;

    color.rgb = function() {
        const { r, g, b } = this;
        return `rgb(${r}, ${g}, ${b})`;
    };

    color.hex = function() {
        const { r, g, b } = this;
        return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
    };

    color.rgba = function(a = 1.0) {
        const { r, g, b } = this;
        return `rgba(${r}, ${g}, ${b}, ${a})`;
    }

    return color;
}

const red = makeColor(255, 0, 0);
console.log(red.rgb()); // rgb(255, 0, 0)
console.log(red.hex()); // #ff0000
console.log(red.rgba()); // rgba(255, 0, 0, 1)