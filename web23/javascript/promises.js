// new Promise((res,rej)=>{
//     res("Resolved");
//     rej("Rejected");
// }).then((a)=>{
//     console.log(a)
// }).catch((b)=>{
//     console.log(b)
// })


// let p1 = new Promise((resolve,reject) =>{
//     let isRoomCleaned = true;
//     if(isRoomCleaned){
//         resolve("Room is cleaned")
//     }
//     else{
//         reject("Room is not yet cleaned")
//     }
// })

// p1.then((res)=>{
//     console.log(res)
// }).catch((err)=>{
//     console.log(err)
// })

//! fetch()

//? Github users api
//! https://api.github.com/users

//? fake store api (product api)
//! https://fakestoreapi.com/products

//?  Users api
//! https://jsonplaceholder.typicode.com

//? products api
//! https://dummyjson.com/products

//? user api
//! https://dummyjson.com/Users



// fetch("https://api.github.com/users")
// .then((res)=>{
//     console.log(res)
//     let data = res.json()
//     console.log(data)
//     data.then((Response)=>{
//         console.log(Response)

//         Response.map((user)=>{
//             console.log(user.login)
//         })
//     }).catch((error)=>{
// console.log(error)
//     })
// }).catch((err)=>{
//     console.log(err)
// })


// fetch("https://fakestoreapi.com/products")
// .then((res)=>{
// console.log(res)
// let productsData = res.json();
// console.log(productsData)

// productsData.then((data)=>{
//     console.log(data)

//     data.forEach((products)=>{
//         //console.log(product)
//         console.log(products.title)
//         console.log(products.price)
//     })
// })
// })

//! Async and Await

// example-1
// async function getUsers(){
//     let response = await fetch("https://jsonplaceholder.typicode.com/users")
//     console.log(response)
//     let usersdata = await response.json()
//     console.log(usersdata)

//     usersdata.forEach((user)=>{
//         console.log(user.userName)
//     })
// }
// getUsers()


// async function getProducts(){
//     let res = await fetch("https://dummyjson.com/products")
//     console.log(res)

//     let data = await res.json()
//     console.log(data.products)

//     data.products.map((prod)=>{
//         console.log(prod.title)
//         console.log(prod.price)
//         console.log(prod.category)
//     })
// }
// getProducts()




//example-2
// async function getproducts(){
//     let res = await fetch("https://fakestoreapi.noksha.dev/api/products")
//     console.log(res)

//     let data =  await res.json()
//     console.log(data.data)

//     data.data.map((prod)=>{
//         console.log(prod.title)
//         console.log(prod.price)
//         console.log(prod.category)
//     })
// }
// getproducts()



//example-3 fetch method with promise chaining
fetch("https://fakestoreapi.noksha.dev/api/products")
.then((res)=>{
    console.log(res)
    let data = res.json()
    console.log(data)
})

