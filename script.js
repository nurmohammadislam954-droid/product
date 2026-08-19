const products=[
    { id:1,
      name:"Laptop" ,
       price:700000,
       category:"Electronics",
       image:"laptop.jpg",
},
 {  id:2,

    name:"Mouse" ,
    price:700,
    category:"Electronics",
    image:"mouse.jpg",
},
 {  id:3,
    name:"shirt" ,
    price:750,
    category:"Fashion",
    image:"shirt.jpg"
},
 {  id:4,
    name:"shoes" ,
    price:2000,
    category:"Fashion",
    image:"shoes.jpg"
},

 {   id:5,
    name:"Book" ,
    price:550,
    category:"Education",
    image:"book.jpg"
}


]

// DOM element
const productContainer=document.getElementById("product-container");
const totalProducts=document.getElementById("total-products");
const totalPrice=document.getElementById("total-price");
const searchInput=document.getElementById("search-input");
const searchBtn=document.getElementById("search-btn");
const productId=document.getElementById("product-id");
const findBtn=document.getElementById("find-btn");
const findResult=document.getElementById("find-result");

// display Products
function displayProducts (productArray){
    productContainer.innerHTML= "";
    productArray.forEach(product=>{
        const productCard=document.createElement("div");
        productCard.classList.add("product-card");
        productCard.innerHTML=`
        <img src="${product.image}" alt="${product.name}">
        <div class="product-info">
        <h2>${product.name} </h2>
        <p><strong>ID:</strong> ${product.id} </p>
        <p><strong>Price:</strong> ${product.price} Tk </p>

        `;
        productContainer.appendChild(productCard);


        })
    
}
// showstatistics
function showStatistics(){
    totalProducts.innerText=products.length;
    const total=products.reduce((sum,product)=>{
        return sum+product.price;

    },0);
    totalPrice.innerText=total+"Tk";


    
}
// show all
document.getElementById("show-all").addEventListener("click",()=>{
    displayProducts(products);
});
// filter by category filter

function filterByCategory(category){
    const filteredProducts=products.filter(
        product=>product.category===category
    );
    displayProducts(filteredProducts);

}
document.getElementById("electronics").addEventListener("click",()=>{
    filterByCategory("Electronics");
});
document.getElementById("fashion").addEventListener("click",()=>{
    filterByCategory("Fashion");
});
document.getElementById("education").addEventListener("click",()=>{
    filterByCategory("Education");
});

// Filter By Price -filter()
document.getElementById("low-price").addEventListener("click",()=>{
    const lowerPriceProducts=products.filter(product=>{
        return product.price<2000;
    });
    displayProducts(lowerPriceProducts);
})

document.getElementById("high-price").addEventListener("click",()=>{
    const highPriceProducts=products.filter(product=>{
        return product.price>=2000;
    });
    displayProducts(highPriceProducts);
})
searchBtn.addEventListener("click",()=>{
    const searchText=searchInput.value.trim().toLowerCase();
    const searchProducts=products.filter(product=>{
        return product.name.toLowerCase().includes(searchText);

    });
    displayProducts(searchProducts);
})
// find product by id-find()
findBtn.addEventListener("click",()=>{
    const id=Number(productId.value);
    const foundProduct=products.find(product=>{
        return product.id===id;
    });
    if(foundProduct){
        findResult.innerHTML=`
        Found:${foundProduct.name} - ${foundProduct.price} Tk
        `;
    }else{
        findResult.innerText="Product not found";

    }
});
// sort low to high -sort()
document.getElementById("sort-low").addEventListener("click",()=>{
    const sortedProducts=[...products].sort((a,b)=>{
        return a.price-b.price;
    });
    displayProducts(sortedProducts);

});
// sort high to Low-sort()
document.getElementById("sort-high").addEventListener("click",()=>{
    const sortedProducts=[...products].sort((a,b)=>{
        return b.price-a.price;
    });
    displayProducts(sortedProducts);
});
// using map()
const productNames=products.map(product=>{
    return product.name;

});
console.log(productNames)
// Initial page load
displayProducts(products)
showStatistics();



