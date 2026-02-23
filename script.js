const products = [
    {id:1, name:"Headphones", price:50, image:"https://images.unsplash.com/photo-1512499617640-c2f999feae9e"},
    {id:2, name:"Smart Watch", price:80, image:"https://images.unsplash.com/photo-1511732351155-1865efcb7b7b"},
    {id:3, name:"Shoes", price:60, image:"https://images.unsplash.com/photo-1528701800489-20be9c2b59d9"},
    {id:4, name:"Backpack", price:40, image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e"}
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const productList = document.getElementById("product-list");
const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");

function displayProducts(){
    productList.innerHTML="";
    products.forEach(p=>{
        productList.innerHTML+=`
        <div class="product">
            <img src="${p.image}">
            <h3>${p.name}</h3>
            <p>$${p.price}</p>
            <button onclick="addToCart(${p.id})">Add to Cart</button>
        </div>`;
    });
}

function addToCart(id){
    const item = cart.find(p=>p.id===id);
    if(item){
        item.quantity++;
    }else{
        const product = products.find(p=>p.id===id);
        cart.push({...product, quantity:1});
    }
    updateCart();
}

function updateCart(){
    cartItems.innerHTML="";
    let total=0;
    cart.forEach((item,index)=>{
        total+=item.price*item.quantity;
        cartItems.innerHTML+=`
        <li>
            ${item.name} ($${item.price})
            <div>
                <button class="quantity-btn" onclick="changeQty(${index},-1)">-</button>
                ${item.quantity}
                <button class="quantity-btn" onclick="changeQty(${index},1)">+</button>
                <button class="remove-btn" onclick="removeItem(${index})">X</button>
            </div>
        </li>`;
    });
    cartCount.textContent=cart.length;
    cartTotal.textContent=total;
    localStorage.setItem("cart",JSON.stringify(cart));
}

function changeQty(index,change){
    cart[index].quantity+=change;
    if(cart[index].quantity<=0) cart.splice(index,1);
    updateCart();
}

function removeItem(index){
    cart.splice(index,1);
    updateCart();
}

function toggleCart(){
    document.getElementById("cart-modal").style.display="flex";
}

function showCheckout(){
    document.getElementById("checkout-modal").style.display="flex";
}

function closeCheckout(){
    document.getElementById("checkout-modal").style.display="none";
}

function processPayment(e){
    e.preventDefault();
    alert("Payment Successful! 🎉");
    cart=[];
    localStorage.removeItem("cart");
    updateCart();
    closeCheckout();
    document.getElementById("cart-modal").style.display="none";
}

displayProducts();
updateCart();