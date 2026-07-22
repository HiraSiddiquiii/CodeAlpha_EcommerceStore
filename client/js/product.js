const params = new URLSearchParams(window.location.search);
const id = params.get("id");

fetch(`http://localhost:5000/api/products/${id}`)
.then(res => res.json())
.then(product => {

document.getElementById("product").innerHTML = `

<img src="https://via.placeholder.com/300">

<h2>${product.name}</h2>

<p>${product.description}</p>

<h3>Rs. ${product.price}</h3>

<button onclick="addToCart()">Add To Cart</button>

`;

});

function addToCart(){

let cart = JSON.parse(localStorage.getItem("cart")) || [];

cart.push(id);

localStorage.setItem("cart",JSON.stringify(cart));

alert("Added To Cart");

}