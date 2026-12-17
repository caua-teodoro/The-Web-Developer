// LEVEL UP FUNCTIONS

// SCOPE -> Variable "Visibility"

// Global variable
const num = 3.14;

function func() {
    // Local variable
    const num = 1;
    console.log(num)
}

func()
console.log(num)