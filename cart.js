let label = document.getElementById("label");
let shoppingCart = document.getElementById("shopping-cart");
let basket = JSON.parse(localStorage.getItem("data")) || [];
let cartAmount = document.getElementById('cartAmount');

let calculation = () => {
    let total = basket.reduce((sum, item) => sum + item.item, 0);
    cartAmount.innerHTML = total;
}

calculation();

let generateCartItems = () => {
    if (basket.length > 0) {
        shoppingCart.innerHTML = basket.map((x) => {
            let search = shopItemsData.find((y) => y.id === x.id);
            if (!search) return '';
            
            return `
                <div class="cart-item">
                    <img width="100" src="${search.image}" alt="${search.name}">
                    <div class="details">
                        <div class="title-price-x">
                            <div class="title-price">
                                <h4>${search.name}</h4>
                                <p class="cart-item-price">Ksh ${search.price}</p>
                            </div>
                            <i onclick="removeItem('${x.id}')" class="bi bi-x-lg"></i>
                        </div>
                        <div class="buttons">
                            <i onclick="decrement('${x.id}')" class="bi bi-dash-lg"></i>
                            <div id="${x.id}" class="quantity">${x.item}</div>
                            <i onclick="increment('${x.id}')" class="bi bi-plus-lg"></i>
                        </div>
                        <h3>Ksh ${x.item * search.price}</h3>
                    </div>
                </div>
            `;
        }).join('');
    } else {
        shoppingCart.innerHTML = '';
        label.innerHTML = `
            <h2>Your cart is empty</h2>
            <a href="index.html">
                <button class="homeBtn">Continue Shopping</button>
            </a>
        `;
    }
}

generateCartItems();

let increment = (id) => {
    let search = basket.find((x) => x.id === id);
    
    if (search) {
        search.item += 1;
    } else {
        basket.push({ id: id, item: 1 });
    }
    
    updateCart();
}

let decrement = (id) => {
    let search = basket.find((x) => x.id === id);
    
    if (!search) return;
    search.item -= 1;
    
    basket = basket.filter((x) => x.item > 0);
    updateCart();
}

let removeItem = (id) => {
    basket = basket.filter((x) => x.id !== id);
    updateCart();
}

let clearCart = () => {
    basket = [];
    updateCart();
}

let updateCart = () => {
    generateCartItems();
    calculation();
    totalAmount();
    localStorage.setItem("data", JSON.stringify(basket));
}

let totalAmount = () => {
    if (basket.length > 0) {
        let amount = basket.reduce((total, item) => {
            let product = shopItemsData.find((x) => x.id === item.id);
            return total + (item.item * (product ? product.price : 0));
        }, 0);
        
        label.innerHTML = `
            <h2>Total Bill: Ksh ${amount}</h2>
            <button class="checkOut">Checkout</button>
            <button onclick="clearCart()" class="removeAll">Clear Cart</button>
            <a href="index.html">
                <button class="homeBtn">Continue Shopping</button>
            </a>
        `;
    } else {
        label.innerHTML = `
            <h2>Your cart is empty</h2>
            <a href="index.html">
                <button class="homeBtn">Continue Shopping</button>
            </a>
        `;
    }
}

totalAmount();

