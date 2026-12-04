let h1 = document.createElement('h1')
console.log(h1)

h1.innerText = "hello world"
document.body.appendChild(h1)

// ----------------------------------------------------------

let section = document.createElement('section')
console.log(section)

document.body.appendChild(section)

let h2 = document.createElement('h2')
h2.innerText = "heading 2"

let p = document.createElement("p")
p.innerText = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum."

section.append(h2,p)

// ----------------------------------------------------------


let aside = document.createElement('aside')
console.log(aside)

document.body.appendChild(aside)

let h1Tag = document.createElement('h1')
h1Tag.innerText = "thomas shellby"

let img = document.createElement('img')
img.src = "https://images4.alphacoders.com/885/885518.jpg"
img.className = "img1"
img.style.height = "500px"
img.style.width = "1000px"

aside.append(h1Tag,img)

// ----------------------------------------------------------


let main = document.createElement('main')
console.log(main)
document.body.appendChild(main)

main.innerHTML=`
<table border="2px">
    <tr>
    <td>1</td>
    <td>1</td>
    </tr>
    <tr>
    <td>2</td>
    <td>2</td>
    </tr>
</table>`

// ----------------------------------------------------------
