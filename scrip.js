




let products = [];
// let cart = JSON.parse(localStorage.getItem("cart")) || [];
let categories = [];
let currentCategory = "";
let cart = [];
let data;

try {
    cart = JSON.parse(localStorage.getItem("cart")) || [];
} catch {
    cart = [];
}

// getProducts();
// renderCart();
// getCategories()
// updateCartBadge();
initHomeOrShopPage()
// getProductsByCategories(category)


async function getProducts() {

    let response = await fetch('https://fakestoreapi.com/products')
    let data = await response.json()
    products = data;
}

async function initHomeOrShopPage() {
    await getProducts();
    updateCartBadge();
    getCategories();
   
}


async function getCategories() {

    // const response = await fetch('https://fakestoreapi.com/products')
    // const data = await response.json()
    // products = data;
    const shopPageCategories = document.querySelector(".categories")
    const homePageCategories = document.querySelector(".categories-container")
    const category = new URLSearchParams(window.location.search).get('category');

// debugger
    for (let i = 0; i < products.length; i++) {

        let exist = 0;

        for (let j = 0; j < categories.length; j++) {
            if (products[i].category == categories[j]) {
                exist = 1;
                break;
            }
        }

        if (exist === 0) {
            categories.push(products[i].category);

            if (homePageCategories) {
                homePageCategories.innerHTML += `
                   <div class="category-card">
                     <img src="${products[i].image}" alt="" onclick="location.href=&quot;shop.html?category=${products[i].category}&quot;">
                     <h3 onclick="getProductsByCategories(&quot;${products[i].category}&quot;)">${products[i].category}</h3>
                   </div>
                 `;
            }

            if (shopPageCategories) {
                shopPageCategories.innerHTML += `
                   <button class="category" onclick="getProductsByCategories(&quot;${products[i].category}&quot;)">
                   ${products[i].category}</button>`;
            }
        }
    }

    if (categories.length > 0) {
        if (category != null) {
            currentCategory = category;
        }
        else {
            currentCategory = categories[0]
        }
        setActiveCategory(currentCategory);
        getProductsByCategories(currentCategory);
    }
}


function getProductsByCategories(category) {
    //    debugger
    currentCategory = category;
    setActiveCategory(category);

    const filteredProductsByCategory = document.querySelector(".products-grid")
    if (!filteredProductsByCategory) return;
    filteredProductsByCategory.innerHTML = "";

    for (let i = 0; i < products.length; i++) {
        if (products[i].category === category) {

            filteredProductsByCategory.innerHTML +=
                `<div class="product-card" onclick="location.href='productDetails.html?_id=${products[i].id}'"->
                        <img src="${products[i].image}" alt="">
                        <h3>${products[i].title}</h3>
                        <p class="price">Price : ${products[i].price}$</p>
                        <div class="product-actions">
                        <button onclick="getProductsById(${products[i].id})">View Product</button>
                        <button onclick="addToCart(event, ${products[i].id})" style="z-index: 1000;";>Add To Cart</button>
                        </div>
                        </div>`

        }
    }
}

function setActiveCategory(selectedCategory) {

    let allCategories = document.querySelectorAll(".category");

    for (let i = 0; i < allCategories.length; i++) {

        if (allCategories[i].textContent.trim() == selectedCategory) {
            allCategories[i].classList.add("active");
        } else {
            allCategories[i].classList.remove("active");
        }
    }
}

function getProductsById(_id) {                   
    // debugger 
    // getProducts();
    // const productId = new URLSearchParams(window.location.search).get('_id');
    let productDetail1 = document.querySelector(".product-container")
    // let productDetail2 = document.querySelector(".product-details")


    if (!productDetail1) return;
    productDetail1.innerHTML = "";
    // productDetail2.innerHTML = "";

    for (let i = 0; i < products.length; i++) {
        if (_id == products[i].id) {
            //    productId = products[i];

            if (productDetail1) {
                productDetail1.innerHTML = `<div class="product-image">
              <img src="${products[i].image}" alt="" />
              </div> 
              <div class="product-info">
              <h1 class="product-title">${products[i].title}</h1>
              <div class="price">
              <span class="old-price">$${(products[i].price * 1.5).toFixed(2)}</span>
              <span class="new-price">$${products[i].price}</span>
              </div>
              <div class="product-benefits">
              <p>✔ Free Delivery</p>
              <p>✔ 7 Days Return</p>
              <p>✔ Cash on Delivery</p>
              </div>
              <div class="rating">Rating : ${products[i].rating.rate}</div>   
              <div class="qty">
              <label>Qty:</label>
              <input type="number" id="productQty" value="1" min="1" />
              </div>
              <button class="add-to-cart" onclick="addToCart(event, ${products[i].id})">Add to Cart</button>
              <button class="buy-now" onclick="checkout()">Check Out</button></br></br>
               <h2>Description</h2></br>
              <p>
              ${products[i].description}
              </p>`

            //     if (productDetail2) {
            //    productDetail2.innerHTML = `

            //    }`;
            }
          
            break;
        }
    }
}

async function initProductPage() {
    const productId = new URLSearchParams(window.location.search).get('_id');
    if (!productId) return;

    await getProducts();
    getProductsById(productId);
}

initProductPage(); // productDetail page prr jane k liye product ki id lene k liye call kiya ha


function addToCart(event, _id) {

    event.stopPropagation();
    alert("Product added to cart:", _id);


    const qtyInput = document.getElementById("productQty");
    let qty = qtyInput ? parseInt(qtyInput.value) : 1;

    if (qty < 1 || isNaN(qty)) qty = 1;

    //    debugger
    let product = null;
    for (let i = 0; i < products.length; i++) {
        if (_id == products[i].id) {
            product = products[i];
            break;
        }
    }

    if (!product) return;

    let exist = false;

    for (let i = 0; i < cart.length; i++) {
        if (cart[i].id == product.id) {
            cart[i].qty += qty;
            exist = true;
            break;
        }
    }

    if (!exist) {
        let cartItem = {
            id: product.id,
            image: product.image,
            title: product.title,
            price: product.price,
            qty: qty
        };
        // debugger
        cart.push(cartItem);
        // localStorage.setItem("cart" , cart)
    }
    saveCart(cart);
    // renderCart();
    // updateCartBadge();
}
function renderCart() {

    // debugger
    let cartList = document.querySelector(".cart-list")
    if (!cartList) return;
    cartList.innerHTML = "";

    for (let i = 0; i < cart.length; i++) {

        cartList.innerHTML += `
                <div class="cart-item">
                <img src="${cart[i].image}" alt="">
                <h4>${cart[i].title} </h4>
                <p ><b>Price :$ ${(cart[i].price)}</b></p>
                <p><b>Qty : ${(cart[i].qty)}</b></p>
                <p><b>Total : $ ${(cart[i].price * cart[i].qty).toFixed(2)}</b></p>
                <button onclick="deleteItemInCart(${cart[i].id})">Delete Item</button>  <br>
                <button onclick="addItem(${cart[i].id})">Add 1<h4>+</h4></button> <br>
                <button onclick="removeItem(${cart[i].id})"><h4>-</h4> Remove 1</button>
                </div>
                `
    }

    grandTotal();
    // updateCartBadge();
}

function deleteItemInCart(_id) {
    //  debugger
    for (let i = 0; i < cart.length; i++) {
        if (_id == cart[i].id) {
            cart.splice(i, 1)
            break;
        }
    }
    saveCart();
    renderCart();
}

function addItem(_id) {
    // debugger
    for (let i = 0; i < cart.length; i++) {
        if (cart[i].id == _id) {
            cart[i].qty += 1;
            break;
        }
    }
    saveCart();
    renderCart();
}

function removeItem(_id) {
    // debugger

    for (let i = 0; i < cart.length; i++) {
        if (cart[i].id == _id && cart[i].qty != 1) {
            cart[i].qty -= 1;
            break;
        }
    }
    saveCart();
    renderCart();
}

function updateCartBadge() {
    // debugger
    const badge = document.querySelector(".cart-count")
    if (!badge) return;

    let count = 0;
    //   cart.forEach(item => count += item.qty);
    for (let i = 0; i < cart.length; i++) {
        count += cart[i].qty;
    }

    badge.textContent = count;

    // cart = JSON.parse(localStorage.getItem("cart"))

    // badge.textContent = cart.length;
}

function grandTotal() {
    let finalBill = 0;
    let showTotal = document.querySelector(".grandTotal");
    if (!showTotal) return;
    showTotal.innerHTML = "";
    for (let i = 0; i < cart.length; i++) {
        finalBill = finalBill + (cart[i].price * cart[i].qty);
        showTotal.innerHTML = "$" + finalBill.toFixed(2);
    }

}

// let savedCart = localStorage.getItem("cart")

// if (savedCart) {
//     cart = JSON.parse(savedCart)
// }

function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
    updateCartBadge();
    localStorage.setItem("cart", JSON.stringify(cart));
}


async function LogIn(event) {
    debugger
    event.preventDefault();
    let username = document.getElementById("id").value;
    let password = document.getElementById("pass").value;
    if (!username || !password) return;

    let response = await fetch('https://fakestoreapi.com/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
    })

    if (!response.ok) {
        let errorText = await response.text();
        alert("Login Failed : " + errorText)
        return;
    }

    data = await response.json();

    localStorage.setItem("token", data.token);
    localStorage.setItem("username", username);

    alert("Login Successful")

    window.location.href = "shop.html";
}

// const token = localStorage.getItem("token")

// function logOut() {
//     localStorage.removeItem("token");
//     if (!localStorage.getItem("token")) {
//         location.href = "login.html";
//     }
//     return;
// }

document.getElementById("logoutLink").addEventListener("click", function () {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    alert("Logged out successfully");
    window.location.href = "index.html";
});


// function openCart() {
//     document.getElementById("cartDrawer").classList.add("active");
//     document.getElementById("cartOverlay").classList.add("active");
//     document.body.style.overflow = "hidden";
// }

function openCart() {
    // debugger
    const cartDrawer = document.getElementById("cartDrawer");
    const cartOverlay = document.getElementById("cartOverlay");

    if (!cartDrawer || !cartOverlay) return;

    renderCart();
    cartDrawer.classList.add("active");
    cartOverlay.classList.add("active");
    document.body.style.overflow = "hidden";
}

document.addEventListener("DOMContentLoaded", async () => {
    await getProducts();
    getCategories();
    updateCartBadge();

    const cartIcon = document.querySelector(".cart-icon");
    if (cartIcon)
        cartIcon.addEventListener("click", openCart);
    updateCartBadge();
});




function closeCart() {
    document.getElementById("cartDrawer").classList.remove("active");
    document.getElementById("cartOverlay").classList.remove("active");
    document.body.style.overflow = "auto";
}

function contact() {
    alert("Please Contact: muhammad.yaseen@expertdigital.co")
}

function checkout() {
    let token = localStorage.getItem("token");
    if (!token) {
        window.location.href = "login.html";

    }
    else {
        let emptyCart = localStorage.removeItem("cart", JSON.stringify(cart));
        alert("You have successfully checked out")
        cart = [];
        renderCart();
        updateCartBadge();
    }

}


document.addEventListener("DOMContentLoaded", function () {
    let token = localStorage.getItem("token");
    let username = localStorage.getItem("username");

    let loginLink = document.getElementById("loginLink");
    let logoutLink = document.getElementById("logoutLink");
    let userNameEl = document.getElementById("userName");

    if (!loginLink || !logoutLink || !userNameEl) return;

    if (token && username) {
        loginLink.style.display = "none";
        userNameEl.style.display = "inline-block";
        logoutLink.style.display = "inline-block";

        userNameEl.textContent = "Hi, " + username;
    } else {
        loginLink.style.display = "inline-block";
        userNameEl.style.display = "none";
        logoutLink.style.display = "none";
    }
});

