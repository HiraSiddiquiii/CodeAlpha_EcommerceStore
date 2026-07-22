const API = "http://localhost:5000/api/products";

const cart = JSON.parse(localStorage.getItem("cart")) || [];

const container = document.getElementById("cart-items");

let total = 0;

async function loadCart(){

    container.innerHTML = "";

    for(const id of cart){

        const res = await fetch(`${API}/${id}`);

        const product = await res.json();

        total += product.price;

        container.innerHTML += `

        <div class="card">

            <h3>${product.name}</h3>

            <p>${product.description}</p>

            <h2>Rs. ${product.price}</h2>

            <button onclick="removeItem('${id}')">
                Remove
            </button>

        </div>

        `;

    }

    document.getElementById("total").innerHTML =
    `Total : Rs. ${total}`;

}

function removeItem(id){

    const updatedCart = cart.filter(item => item !== id);

    localStorage.setItem("cart", JSON.stringify(updatedCart));

    location.reload();

}

loadCart();