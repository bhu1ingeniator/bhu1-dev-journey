async function getproducts(){
    let res = await fetch("https://dummyjson.com/products");
    console.log(res);

    let productsData = await res.json();
    console.log(productsData);

    let section = document.createElement("section");
    document.body.appendChild(section);

    productsData.products.map((product)=>{
        console.log(product);

        let aside = document.createElement("aside");
        console.log(aside);
        section.appendChild(aside);

        let h2 = document.createElement("h2");
        // console.log(h2);
        h2.innerText = product.title;

        let image = document.createElement("image");
        image.src = product.image;

        let price = document.createElement("Price")
        price.innerText = "price: $"+product.price;

        let category = document.createElement("C");
        category.innerText = "category:"+product.category;

        let button = document.createElement("button");
        button.innerText = "Add to cart";
        
        aside.append(
            h2,image,price,category,button
        );


    })
}
getproducts()