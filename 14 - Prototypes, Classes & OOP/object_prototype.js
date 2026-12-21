/**
 * Object Prototype
    In JavaScript, Object.prototype is the root object at the top
        of the prototype chain. Almost every object you create—whether
        it's a plain object {} , an array, a function,
        or a Date—automatically inherits properties and methods from Object.prototype.
 */

const user = { name: "Caua" };

// 'name' is directly on 'user'
console.log(user.name); // "Alex"

// 'hasOwnProperty' is NOT on 'user', so JS finds it on Object.prototype
console.log(user.hasOwnProperty("name")); // true

console.log(Array.prototype);

//console.log(String.prototype);

String.prototype.greet = () => {console.log("Welcome")};

const nameUser = "Caua";
nameUser.greet();