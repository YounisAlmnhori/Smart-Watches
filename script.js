
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name, price, image){

cart.push({name,price,image
});

localStorage.setItem("cart", JSON.stringify(cart));

alert("Added to cart");
}

if(document.getElementById("cartItems")){

let items = document.getElementById("cartItems");
let totalBox = document.getElementById("total");

function displayCart(){

    items.innerHTML = "";

    let total = 0;

    cart.forEach((item,index)=>{

        total += item.price;

        items.innerHTML += `<div class="cart-card">
            <img src="${item.image}" alt="${item.name}">
            <h3>${item.name}</h3>
            <p>$${item.price}</p>
            <button onclick="removeItem(${index})">Delete</button></div>`;});

    totalBox.innerHTML = "Total: $" + total;
}
displayCart();
}

function removeItem(index){
    cart.splice(index,1);
    localStorage.setItem("cart",JSON.stringify(cart));
    location.reload();
}
function order(){
alert("Order placed (demo only)");
localStorage.removeItem("cart");
location.reload();
}