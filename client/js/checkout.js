const cart = JSON.parse(localStorage.getItem("cart")) || [];


document
.getElementById("checkoutForm")
.addEventListener("submit",placeOrder);



async function placeOrder(e){

e.preventDefault();


const token = localStorage.getItem("token");


const shippingAddress =
document.getElementById("address").value;



const products = cart.map(id=>({

    product:id,

    quantity:1

}));



const response = await fetch(
"http://localhost:5000/api/orders",
{

method:"POST",

headers:{

"Content-Type":"application/json",

Authorization:`Bearer ${token}`

},

body:JSON.stringify({

products,

totalAmount:0,

shippingAddress

})


});


const data = await response.json();


if(response.ok){

alert("Order Placed Successfully!");

localStorage.removeItem("cart");

window.location.href="index.html";

}
else{

alert(data.message);

}


}