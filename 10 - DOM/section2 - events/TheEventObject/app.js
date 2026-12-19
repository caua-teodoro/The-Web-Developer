document.querySelector('button').addEventListener('click', function (evt) {
    console.log(evt);
})

const input = document.querySelector('input');
// input.addEventListener('keydown', function () {
//     console.log("KEYDOWN");
// })

// input.addEventListener('keyup', function () {
//     console.log("KEYUP");
// })

input.addEventListener('keydown', function (evt) {
    console.log("KEYDOWN " + evt.key);
})


window.addEventListener('keydown', function(evt) {
    // console.log(evt.code);

    switch(evt.code) {
        case 'ArrowUp':
            console.log("UP");
            break;
        case 'ArrowDown':
            console.log("DOWN");
            break;
        case 'ArrowRight':
            console.log("RIGHT");
            break;
        case 'ArrowLeft':
            console.log("LEFT");
            break;
        default:
            console.log("IGNORED");
    }


})