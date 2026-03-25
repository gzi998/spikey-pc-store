let products = [
{ name:"RX 7600", price:50000, category:"gpu" },
{ name:"RTX 3060", price:65000, category:"gpu" },
{ name:"i5 10400F", price:20000, category:"cpu" },
{ name:"Ryzen 5 3600", price:22000, category:"cpu" },
{ name:"16GB RAM", price:8000, category:"ram" },
{ name:"32GB RAM", price:14000, category:"ram" }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let currentFilter = "all";

function displayProducts() {
    const container = document.getElementById("products");
    if(!container) return;

    const search = document.getElementById("search")?.value.toLowerCase() || "";
    container.innerHTML = "";

    products
    .filter(p => currentFilter==="all" || p.category===currentFilter)
    .filter(p => p.name.toLowerCase().includes(search))
    .forEach(p => {
        container.innerHTML += `
        <div class="card">
            <h3>${p.name}</h3>
            <p class="price">${p.price} DA</p>
            <button class="btn" onclick="addToCart('${p.name}', ${p.price})">Add to Cart</button>
        </div>`;
    });
}

function filter(cat){
    currentFilter = cat;
    displayProducts();
}

function addToCart(name, price){
    cart.push({name, price});
    saveCart();
    alert("Added!");
}

function saveCart(){
    localStorage.setItem("cart", JSON.stringify(cart));
}

function loadCart(){
    const div = document.getElementById("cartItems");
    if(!div) return;

    let total = 0;
    div.innerHTML = "";

    cart.forEach((item,i)=>{
        total += item.price;
        div.innerHTML += `
        <div class="cart-item">
            ${item.name} - ${item.price} DA
            <button onclick="removeItem(${i})">❌</button>
        </div>`;
    });

    document.getElementById("total").innerText = "Total: " + total + " DA";
}

function removeItem(i){
    cart.splice(i,1);
    saveCart();
    loadCart();
}

function checkoutWhatsApp(){
    let message = "🛒 Order:%0A";
    let total = 0;

    cart.forEach(item=>{
        message += `${item.name} - ${item.price} DA%0A`;
        total += item.price;
    });

    message += `Total: ${total} DA`;

    window.open(`https://wa.me/213XXXXXXXXX?text=${message}`);
}

document.getElementById("search")?.addEventListener("input", displayProducts);

displayProducts();
loadCart();