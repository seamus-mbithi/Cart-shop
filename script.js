let shop = document.getElementById("shop");
let basket = JSON.parse(localStorage.getItem("data")) || [];
let cartAmount = document.getElementById('cartAmount');

let generateShop = () => {
    shop.innerHTML = shopItemsData.map((x) => {
        let search = basket.find((item) => item.id === x.id) || {};
        let { id, name, price, desc, image } = x;
        return `
            <div id="product-id-${id}" class="item">
                <img width="200" height="200px" src="${image}" alt="${name}">
                <div class="details">
                    <h3>${name}</h3>
                    <p>${desc}</p>
                    <div class="price-quantity">
                        <h3>Ksh ${price}</h3>
                        <div class="buttons">
                            <i onclick="decrement('${id}')" class="bi bi-dash-lg"></i>
                            <div id="${id}" class="quantity">
                                ${search.item ? search.item : 0}
                            </div>
                            <i onclick="increment('${id}')" class="bi bi-plus-lg"></i>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join("");
}

generateShop();

let increment = (id) => {
    let search = basket.find((x) => x.id === id);
    
    if (search) {
        search.item += 1;
    } else {
        basket.push({
            id: id,
            item: 1
        });
    }
    
    updateCart();
    localStorage.setItem("data", JSON.stringify(basket));
}

let decrement = (id) => {
    let search = basket.find((x) => x.id === id);
    
    if (!search) return;
    if (search.item === 0) return;
    
    search.item -= 1;
    basket = basket.filter((x) => x.item > 0);
    
    updateCart();
    localStorage.setItem("data", JSON.stringify(basket));
}

let updateCart = () => {
    generateShop();
    calculation();
}

let calculation = () => {
    let total = basket.reduce((sum, item) => sum + item.item, 0);
    cartAmount.innerHTML = total;
}

calculation();

