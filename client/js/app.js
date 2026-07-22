const API = "http://localhost:5000/api/products";

async function loadProducts() {

    const res = await fetch(API);

    const products = await res.json();

    const container = document.getElementById("products");

    container.innerHTML = "";

    products.forEach(product => {

        container.innerHTML += `

        <div class="card">

            <img src="https://via.placeholder.com/200">

            <h3>${product.name}</h3>

            <p>${product.description}</p>

            <h2>Rs. ${product.price}</h2>

            <a href="product.html?id=${product._id}">
                <button>View Details</button>
            </a>

            <button onclick="addToCart('${product._id}')">
                Add To Cart
            </button>

        </div>

        `;

    });

}

function addToCart(id){

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push(id);

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Product Added To Cart");

}

loadProducts();