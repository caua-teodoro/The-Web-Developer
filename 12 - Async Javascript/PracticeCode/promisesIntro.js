/**
 * ENTER PROMISES
 * A Promise is an object representing the eventual completion or failure
 *  of an asynchronous operation
 */

// THE CALLBACK VERSION
// sucess and failure both are callbacks
const fakeRequestCallback = (url, success, failure) => {
    const delay = Math.floor(Math.random() * 4500) + 500;
    setTimeout(() => {
        if (delay > 4000) {
            failure('Connection Timeout :(')
        } else {
            success(`Here is your fake data from ${url}`)
        }
    }, delay)
}

// fakeRequestCallback("books.com",
//     function (data) { // Sucess
//         console.log("IT WORKED");
//         console.log(data);
// },
//     function (data) { // failure
//         console.log("Error.");
//         console.log(data);
//     });


// Callback hell
fakeRequestCallback("books.com/pages1",
    function (data) { // Sucess
        console.log("IT WORKED - PAGE 1");
        console.log(data);

        fakeRequestCallback("books.com/pages2",
            function () { // Sucess 2nd request
                console.log("IT WORKED - PAGE 2");

                fakeRequestCallback("books.com/pages3",
                    function () {
                        console.log("IT WORKED - PAGE 3");
                    },
                    function () {
                        console.log("Error - PAGE 3");
                    }
                )
            },
            function () { // failure 2nd request
                console.log("Error - PAGE 2");
            }
        );
    },
    function (data) { // failure
        console.log("Error - PAGE 1");
        console.log(data);
    });