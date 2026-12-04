async function getproducts() {
    let res = await fetch("https://fakestoreapi.com/products")
    console.log(res)
    let productsData = await res.json();
    console.log(productsData)

    let section = document.createElement('section')
    console.log(section)
    document.body.appendChild(section)

    productsData.map((product)=>{
        console.log(product)

        let aside = document.createElement('aside')
        console.log(aside)
        section.appendChild(aside)

        let h3 = document.createElement('h3')
        h3.innerText = `${product.title}`
        console.log(h3)

        let img = document.createElement('img')
        img.src = `${product.image}`
        console.log(img)

        let p = document.createElement('p')
        p.innerText = `${product.price}`
        console.log(p)

        let button = document.createElement('button')
        button.innerText = "Add to cart"
        console.log(button)

        aside.append(h3,img,p,button)
    })
}
getproducts()