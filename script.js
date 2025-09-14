
//Elements Refernces
const productsContainer= document.getElementById("productsContainer");

const cartContainer= document.getElementById("cartContainer");

const feedbackElement = document.getElementById("feedback");

const clearCartBtn = document.getElementById("clearCart");

const sortByPriceBtn = document.getElementById("sortByPrice");

//default products
const products = [
    {
        id:1,
        name:"Laptop",
        price:50000,
    },
    {
        id:2,
        name:"Phone",
        price:20000,
    },
    {
        id:3,
        name:"Tablet",
        price:5000,
    },
    {
        id:4,
        name:"Smart Watch",
        price:1000,
    },
            {
        id:5,
        name:"Head Phones",
        price:500,
    },
];

//empty cart
const cart =[];

//used to reset the timer
let timerId;

clearCartBtn.addEventListener("click",()=>{
    console.log("clear cart button");
    cart.length=0;
    renderCartDetails();
    updateUserFeedback("cart is clear");
});

sortByPriceBtn.addEventListener("click",()=>{
    cart.sort(function(item1,item2){
        return item1.price - item2.price;
    });
    renderCartDetails();
});


function renderProductDetails(){
    products.forEach(function(product){
    // let productRow = `<div class ="product-row"><p>${product.name} - Rs. ${product.price}</p><button>Add to cart</button></div>`;
    // productsContainer.insertAdjacentHTML("beforeend",productRow);
    const divElement = document.createElement('div');
    divElement.className = "product-row";
    divElement.innerHTML = `<p>${product.name} - Rs. ${product.price}</p><button onclick="addToCart(${product.id})">Add to cart</button>`;
    productsContainer.appendChild(divElement);
});
}

function renderCartDetails(){
    cartContainer.innerHTML = "";
    cart.forEach(function(product){ 
        const {id, name, price} = product;
    const cartItemRow = `<div class="product-row">
        <p>${name} - Rs. ${price}</p>
        <button onclick="removeFromCart(${id})">Remove</button></div>`;
        cartContainer.insertAdjacentHTML("beforeend",cartItemRow);
        });
        const totalPrice = cart.reduce(function(acc,curProduct){
            return acc+curProduct.price;
        },0);
        document.getElementById("totalPrice").textContent = `Rs.${totalPrice}`;
}

//Function to add the item into cart
function addToCart(id){

//check if the product is already available in the cart.
const isProductAvailable = cart.some(function(product){
        return product.id === id;
});

//to check if item already added to the cart
if(isProductAvailable){
    const productToAdd=products.find(function(product){
    return product.id === id;
});
    // feedbackElement.textContent=`${productToAdd.name} already added to the cart`;
    updateUserFeedback(`${productToAdd.name} already added to the cart`,"error");
    return;
}

//adding item to the cart
const productToAdd=products.find(function(product){
    return product.id === id;
});
console.log(productToAdd);
cart.push(productToAdd);
renderCartDetails();

// //destructuring
// const {id:productId, name, price} = productToAdd;

// //adding item into the Availbale container using js
// const cartItemRow = `<div class="product-row">
// <p>${name} - Rs. ${price}</p>
// <button onclick="removeFromCart">Remove</button></div>`;
// cartContainer.insertAdjacentHTML("beforeend",cartItemRow);

updateUserFeedback(`${productToAdd.name} is added to the cart`,"success");
};


//onlclick function to remove the item in cart
function removeFromCart(id){
    // const updatedCart = cart.filter(function(product){
    //     return product.id !== id;
    const product = cart.find((product)=>product.id === id);
    // });
    const productIndex = cart.findIndex((product)=>product.id === id);
    cart.splice(productIndex,1);
    updateUserFeedback(`${product.name} is removed from teh cart`);
    renderCartDetails();
}


function updateUserFeedback(msg,type){
    clearTimeout(timerId);
    feedbackElement.style.display="block";
    //type-success(green),error(red);
    if(type=="success"){
        feedbackElement.style.background="green";
        feedbackElement.style.color="white";
    }
    if(type=="error"){
        feedbackElement.style.background="red";
        feedbackElement.style.color="white";
    }
    feedbackElement.textContent=msg;

    timerId = setTimeout(function(){
        feedbackElement.style.display="none";
    },3000)
}


//rendering products;
renderProductDetails();