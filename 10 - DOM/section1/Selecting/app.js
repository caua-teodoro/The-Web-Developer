/**
 * SELECTING
 *  getElementById
 *  getElementsByTagName
 *  getElementsByClassName
 * 
 * NEWER WAY
 *  querySelector x querySelectorAll
 */

// getElementById
const banner = document.getElementById('banner');
console.log(banner);

// getElementsByTagName
const allImages = document.getElementsByTagName('img');
console.log(allImages);

for (let image of allImages) {
    console.log(image.src);
}

for (let image of allImages) {
    image.src = "https://plus.unsplash.com/premium_photo-1675848495392-6b9a3b962df0?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";
}

// getElementsByClassName
const squareImages = document.getElementsByClassName('square');

for (let s of squareImages) {
    s.src = "https://plus.unsplash.com/premium_photo-1675848493910-5474ee04c3e3?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";
}

// Take the first Match => querySelector
// const firstP = document.querySelector('p');
// firstP.style = 'color: red';


const allP = document.querySelectorAll('p');
console.log(allP);

const allAnchorsInParagraphs = document.querySelectorAll('p a');
for (let anchor of allAnchorsInParagraphs) {
    anchor.style = 'color: red';
}