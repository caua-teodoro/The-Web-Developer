const newImg = document.createElement('img')
newImg.src = "https://images.unsplash.com/photo-1790870610101-83da8f5aaff4?q=80&w=1157&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"


document.body.appendChild(newImg)
newImg.classList.add('square')

const newH3 = document.createElement('h3')
newH3.innerText = 'CREATE WITH document.createElement()'
document.body.appendChild(newH3)

newH3.append(' I can use append for concat this') // prepend also works

// if i can put one element between others without be a child
// insertAdjacentElement()

// REMOVE 
const img = document.querySelector('img')
//img.parentElement.removeChild(img)
img.remove()