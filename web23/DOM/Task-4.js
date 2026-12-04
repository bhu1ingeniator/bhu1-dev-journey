
async function getProducts() {

   
    let res = await fetch("https://dummyjson.com/products");

    console.log(res);

   
    let productsData = await res.json();

    console.log(productsData);

    
    let section = document.createElement("section");

    document.body.appendChild(section);

    
    productsData.products.map((product) => {

        console.log(product);

        
        let aside = document.createElement("aside");

        section.appendChild(aside);

        
        let h3 = document.createElement("h3");

        h3.innerText = product.title;

        
        let img = document.createElement("img");

        img.src = product.thumbnail;

        
        let p = document.createElement("p");

        p.innerText = "Price: $" + product.price;

        let category = document.createElement("p");

        category.innerText = "Category: " + product.category;

        
        let rating = document.createElement("p");

        rating.innerText = "Rating: " + product.rating;

        let button = document.createElement("button");

        button.innerText = "Add to Cart";

        button.addEventListener("click", () => {

            alert(product.title + " added to cart!");

        }); 
        aside.append(
            h3,
            img,
            p,
            category,
            rating,
            button
        );

    });

}
getProducts();
