const h1 = document.querySelector('h1');
console.log(h1);

const p = document.querySelector('p');
console.log(p.innerText); // textContent -> see everything (display none for example)

const allLinks = document.querySelectorAll('a');
for (let link of allLinks) {
    link.innerText = 'LINK!'
    //link.href = 'https://www.youtube.com/watch?v=LYU-8IFcDPw&list=RDLYU-8IFcDPw&start_radio=1'
}

//document.querySelector('h1').innerText = '<i> askjd </i>'
document.querySelector('h1').innerHTML = '<i>TITLE</i>'
document.querySelector('h1').innerHTML += '<i> WITH InnerHTML</i>'

// inline styles 
h1.style.color = 'green';
h1.style.fontSize = '3em';


// ATRIBUTES
const firstImage = document.querySelector('#banner');
// firstImage.id = 'whoops';
 
const firstLink = document.querySelector('a')
console.log(firstLink.href)
console.log(firstLink.getAttribute('href'))
firstLink.setAttribute('href', 'https://www.youtube.com/watch?v=LYU-8IFcDPw&list=RDLYU-8IFcDPw&start_radio=1')


const h2 = document.querySelector('h2')
h2.setAttribute('class', 'purple border')

console.log(h2.classList)
h2.classList.add('textDecoration')

h2.classList.toggle('purple') 
h2.classList.toggle('purple')

// Parent/Child Element
console.log(h2.parentElement.parentElement.parentElement)
console.log(h2.childElementCount)

console.log(p.childElementCount)
console.log(p.children)

const squareImages = document.querySelectorAll('.square')
for (let s of squareImages) {
    s.setAttribute('src', 'https://images.unsplash.com/photo-1776395023337-e3c02cf761a7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D')
}

const firstSquareImage = squareImages[0]
// console.log(firstSquareImage.nextSibling)
console.log(firstSquareImage.nextElementSibling)