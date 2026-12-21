/**
 * CONSTRUCTOR FUNCTION
 * 
 * what is a constructor function?
 *  A constructor function is a function that is used to create objects.
 *  It is a way to create multiple instances of similar objects using the `new` keyword.
 * 
 */

// constructor function x factory function
//  The main difference between a constructor function and a factory function is
//  that a constructor function uses the `new` keyword to create an instance of an object,
//  while a factory function simply returns an object.

// example
function Car(make, model, year) {
    this.make = make;
    this.model = model;
    this.year = year;
}

// The new keyword does the following:
// 1. Creates a new empty object.
// 2. Sets the prototype of the new object to the constructor function's prototype.
// 3. Binds `this` to the new object.
// 4. Executes the constructor function, adding properties and methods to the new object.
// 5. Returns the new object.

function speedUp() {
    console.log("Speeding up...");
}

Car.prototype.speedUp = speedUp;


const myCar = new Car("Toyota", "Corolla", 2020);
console.log(myCar.make); // "Toyota"
console.log(myCar.model); // "Corolla"
console.log(myCar.year); // 2020

myCar.speedUp(); // "Speeding up..."