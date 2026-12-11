let user=JSON.parse(localStorage.getItem('userDetails'))
console.log(user)


let profile=document.getElementById('profile')
console.log(profile)
profile.src='${user.image}'

function logout(){
    window.location.href="Login.html"
}
let cart = JSON.parse(localStorage.getItem('cart')) || []
document.getElementById('cartLink').innerText = `${cart.length}`

let cartItems = document.getElementById('cartItems')
console.log(cartItems)
let total = 0;

cartItems.innerHTML = cart.map((item, index)=>{
    total += item.price
    return`
    <div class="card">
    <h3>${item.name}</h3>
    <img src="${item.image}" alt="" >
    <p> Rs ${item.price}/-</p>
    <button onclick="removeItem(${index})">Remove Item</button>
    </div>
    `
}).join('')

document.getElementById('total').innerText = `Totalprice: ${total}`

function removeItem(id){
    console.log(id)
    let ans = window.confirm("Are you sure you want to remove a item")
    if(ans){
        cart.splice(id,1)
        localStorage.setItem('cart',JSON.stringify(cart))
        window.location.reload()
    }
}


function clearCart(){
    let ans = window.confirm("Are you sure you want to remove all item")
    if(ans){
        cart = []
        localStorage.setItem('cart',JSON.stringify(cart))
        window.location.href = `./HomePage.html`
    }
}

function checkout(){
    alert(`Thank you for shopping with us. Total Bill ₹${total}/-`)
    cart = []
    localStorage.setItem('cart',JSON.stringify(cart))
    window.location.href =`./HomePage.html`
}