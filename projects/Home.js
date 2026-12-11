let user=JSON.parse(localStorage.getItem('userDetails'))
console.log(user)


let profile=document.getElementById('profile')
console.log(profile)
profile.src='${user.imageUrl}'

function logout(){
    window.location.href="Login.html"
}

//Products Data

let products=[
    
    {
        id:1 ,
        name:"Tomato",
        category: "Vegetables",
        price: 30,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOFTxiHPcZc6gXjlKDvhRmvexVMXRhlducvs7wecdiGg&s=10"
    },
    {
        id: 2,
        name: "Potato",
        category: "Vegetables",
        price: 40,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTI0pVme6fnWEDb3DE4eu1vH1iMMMgyr-e7coDi4cwh6w&s=10"
    },
    {
        id: 3,
        name: "Onion",
        category: "Vegetables",
        price: 35,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRd6yLWCmFDJVxR2PDcfT2rPXJNC7A0jbem9S5NA5ksmQ&s=10"
    },
    {
        id: 4,
        name: "Carrot",
        category: "Vegetables",
        price: 50,
        image: "https://t4.ftcdn.net/jpg/02/28/90/67/360_F_228906712_r4bb71gSmKvyDHq54JvjXAhKWpQiqWvX.jpg"
    },

    
    {
        id: 5,
        name: "Apple",
        category: "Fruits",
        price: 120,
        image: "https://media.istockphoto.com/id/1439436349/photo/red-apple-isolated-on-white-background-clipping-path-full-depth-of-field.jpg?s=612x612&w=0&k=20&c=Zi8kdlLPWQSd7IN_KcrlLRU9MpdQo7YKyGQpH90iQmg="

    },
    {
        id: 6,
        name: "Mango",
        category: "Fruits",
        price: 80,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTP3hmqXvM4Q5uuPb2sfen_A2gQ_FJqhbvTQDWMtNzWxQ&s=10mango.jpg"
    },
    {
        id: 7,
        name: "Banana",
        category: "Fruits",
        price: 50,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdMyrahTOsazTSxPpjkj1XKCJZszbTLJkDdRfppA600A&s=10"
    },
    {
        id: 8,
        name: "Orange",
        category: "Fruits",
        price: 60,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRXwWRrtnPcO5Yn6UfH1OAl1RJMFsROhztJzYFBVrKiQ&s=10"
    },
    {
        id: 9,
        name: "Milk",
        category: "Dairy",
        price: 30,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnvlHqjvKJdm-TNTjV9T5U8lwCtvyASmH0EJYa34J0VA&s=10"
    },
    {
        id: 10,
        name: "Cheese",
        category: "Dairy",
        price: 100,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQeoZan9I5Z0joqS7yZd4hH9WXAHtzgnHOK1Gcj5JZn6g&s=10"
    },
    {
        id: 11,
        name: "Butter",
        category: "Dairy",
        price: 55,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRx-lUm1ESxsWcK6ANScHTRhyw3XCV717CLVHoha5ln5Q&s=10"
    },
    {
        id: 12,
        name: "Curd",
        category: "Dairy",
        price: 40,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBKZUpdomHTtYBEM9G97u3r0tPsXFgPYEm8x4NIYAJSw&s=10"
    },

    {
        id: 13,
        name: "Chicken",
        category: "Meat",
        price: 250,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-EnAxq_CLi7MqLwFfpDl4Gs-X-gFLtSz7CWX3DbNNiw&s=10"
    },
    {
        id: 14,
        name: "Mutton",
        category: "Meat",
        price: 750,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5mob8I5XKxLHgfpoanOLGXf4rJqnYy7PdPwIYqS42ogc9d_WLGTXzggc&s=10"
    },
    {
        id: 15,
        name: "Fish",
        category: "Meat",
        price: 200,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkQ7ZXRKG1L1Rkwg_NBEh8NUFrDL7mCzMKPBKgTOcWYA&s=10"
    },
    {
        id: 16,
        name: "Prawns",
        category: "Meat",
        price: 300,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPSufVQ5I2RjC_LCj4H3JckNHP-iU2kjkESsxuCCVI6w&s=10"
    },
    {
        id: 17,
        name: "Cabbage",
        category: "Vegetables",
        price: 40,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSM3YifPXa7H-gnrkgxzRWvqAdmmLywqDsoOatSBhI6Ww&s=10"
    },
    {
        id: 18,
        name: "Cauliflower",
        category: "Vegetables",
        price: 45,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAdvd65y45I_CZd_8SrBnLaDLAWUjJpo_B13lCPysQsQ&s=10"
    },
    {
        id: 19,
        name: "Brinjal",
        category: "Vegetables",
        price: 35,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVFEpE_8_g7wPk9xhPy_vDkaJYiYmefSi0X8VRN99aDw&s=10"
    },
    {
        id: 20,
        name: "Capsicum",
        category: "Vegetables",
        price: 60,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3BrVn8kHeRfI__7lwiLMiSau8fr5vHTYwvxABrTqfoQ&s=10"
    },
    {
        id: 21,
        name: "Spinach",
        category: "Vegetables",
        price: 25,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLTLsGGBA2YLJCEMIiqFYpyGK0HKRjuPYtIkTjN60npA&s=10"
    },
    {
        id: 22,
        name: "Grapes",
        category: "Fruits",
        price: 90,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPerMckEr2pFQyWsaBFm1qGHvQqtf-qo4RiRVaPcHQdQ&s=10"
    },
    {
        id: 23,
        name: "Pineapple",
        category: "Fruits",
        price: 70,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjZURdbp7UO8PebH7IXAWAS2YGAs4OFCn3nW3hguU1Ig&s=10"
    },
    {
        id: 24,
        name: "Watermelon",
        category: "Fruits",
        price: 40,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSf8G1tU9zwRNttFP2zg0bC0BU3wp4HmWEurH-2mMZ6w&s=10"
    },
    {
        id: 25,
        name: "Papaya",
        category: "Fruits",
        price: 50,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVD_PZPrkJ93UVojowf-OCwb9LCKF0KsyVJtBeSdLv_-817NZYonwGg9Tm&s=10"
    },
    {
        id: 26,
        name: "Pomegranate",
        category: "Fruits",
        price: 150,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjbSMUhtfZGPkrJkRrUMQOoyAWeTIpr2EuZECxsN7Flg&s=10"
    },
    {
        id: 27,
        name: "Paneer",
        category: "Dairy",
        price: 90,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSnSzx9ihiJ4sDjXPhg71wkJCrlvrY2-bi0yzOhm5KCA&s=10"
    },
    {
        id: 28,
        name: "Ghee",
        category: "Dairy",
        price: 180,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmR4WAzZg1Vxhm-58Um13jCtaGRZYeHvPcxzNTrBKAdg&s=10"
    },
    {
        id: 30,
        name: "Yogurt",
        category: "Dairy",
        price: 50,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvdnZ5o89YkPp4T5Nk5bg47ArPvMDkZiSc0KpLdCM_jg&s=10"
    },
    {
        id: 32,
        name: "Salmon",
        category: "Meat",
        price: 450,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROGLWqOEWRWQMEFrzFHRP5qj1_IwPopgX7LwDchoK8VA&s=10"
    },
    {
        id: 33,
        name: "Crab",
        category: "Meat",
        price: 350,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8CfFX9Yd4bi_fWmBC1JBwc2ypsfGGkAlFT16nfghlNw&s=10"
    },
   {
        id: 34,
        name: "Egg",
        category: "Meat",
        price: 120,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKTtrhb6EOR-vDLFGBolpuxjPNyNnv3mTpReG61tmpfBlnKi_J4qApLfJC&s=10"
   }
    
];

console.log(products)

let productContainer=document.getElementById('productContainer')
console.log(productContainer)

function displayProducts(items){

    productContainer.innerHTML=items.map((prod)=>{
        return`
           <div class="card">
            <h2>${prod.name}</h2>
            <img src="${prod.image}" alt="">
            <p>Rs ${prod.price}</p>
            <button onclick="addToCart(${prod.id})">Add to Cart</button>
           </div>
        `
    }).join('')
}

displayProducts(products)

//-----------------------------------------------------------------

function showCategory(items){

    if(items==="All")
    {
        displayProducts(products)
    }
    else{
    let data=products.filter((p)=>p.category===items)
    console.log(data)
    displayProducts(data)
    }
} 

function addToCart(id){
    let cart = JSON.parse(localStorage.getItem('cart'))||[]

    let productData = products.find((p)=>p.id===id)
    cart.push(productData)

    alert(`${productData.name} added to cart`)

    localStorage.setItem('cart',JSON.stringify(cart))

    document.getElementById('cartLink').innerText=`${cart.length}`

}