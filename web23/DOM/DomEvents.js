//! DO Events

//? click events

// let btn = document.querySelector('button')
// console.log(btn)

//? using addEventListner()

// btn.addEventListener('click',()=>{
//     console.log('Button clicked')
//     console.log(10+10)
// })

// btn.onclick=()=>{
//     console.log('btn clicked')
// }

//? Mouse events

// btn.addEventListener('mouseover',()=>{
//     console.log("Mouse over triggered")
// })

// btn.addEventListener('mouseout',()=>{
//     console.log("Mouse out triggered")
// })  

// let h2 = document.querySelector('h2')
// h2.onmouseover=()=>{
//     console.log("h2 hovered")
// }

// h2.onmouseout=()=>{
//     console.log("h2 mouse out")
// }


//? Keyboard events

// window.addEventListener('keydown',(e)=>{
//     console.log("Key down triggered")  
// })

// window.addEventListener('keyup',()=>{
//     console.log("Key up triggered")
// })



// window.onkeydown=()=>{
//     console.log("Key down")
// }

// window.onkeyup=()=>{
//     console.log("Key up")
// }


// function showMessage(){
//     document.querySelector('h1').innerText="Welcome to JavaScript"
// }

// function changeColor(color){
//     document.body.style.backgroundColor=color
// }
//? Form events

let myForm = document.querySelector('form')
console.log(myForm)

myForm.addEventListener('submit',(e)=>{
    e.preventDefault()


    let un = document.getElementById('user')
    let email = document.getElementById('email')
    let pwd = document.getElementById('password')
    let phnum = document.getElementById('phnum')

    console.log(un.name+":"+un.value)
    console.log(email.name+":"+email.value)
    console.log(pwd.name+":"+pwd.value)
    console.log(phnum.name+":"+phnum.value)

    console.log("Form Submitted")
})

//! ways to add form events
//? using AddEventListner()
//? using in-built methods()
