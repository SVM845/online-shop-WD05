/*  SELECT ELEMENTS  */

const gpuContainer = document.querySelector(".gpu-container");
const cpuContainer = document.querySelector(".cpu-container");
const ramContainer = document.querySelector(".ram-container");
const monitorContainer = document.querySelector(".monitor-container");

const cartIcon = document.querySelector("#cart");
const cartSidebar = document.querySelector(".cart-sidebar");
const cartOverlay = document.querySelector(".cart-overlay");
const closeCart = document.querySelector(".close-cart");

const cartItems = document.querySelector(".cart-items");
const cartTotal = document.querySelector(".cart-total");
const cartCount = document.querySelector(".cart-count");
const checkoutBtn = document.querySelector(".checkout-btn");

const searchInput = document.querySelector(".search-bar input");
const searchButton = document.querySelector("#search-button");

const addToCartSound = new Audio("./sounds/add-to-cart.wav");

/*  CART OPEN / CLOSE  */

function openCart() {
  cartSidebar.classList.add("active");
  cartOverlay.classList.add("active");
}

function closeCartSidebar() {
  cartSidebar.classList.remove("active");
  cartOverlay.classList.remove("active");
}

cartIcon.addEventListener("click", openCart);

closeCart.addEventListener("click", closeCartSidebar);

cartOverlay.addEventListener("click", closeCartSidebar);


/*  PRODUCTS ARRAY  */

let products = [];


/*  PRODUCT RENDERING  */
// Connect each category to its container.
const containers = {
  gpu: gpuContainer,
  cpu: cpuContainer,
  ram: ramContainer,
  monitor: monitorContainer,
};

// getting the products from django/products database
async function getProducts(searchTerm = "") {
  try {
    const url = new URL("http://127.0.0.1:8000/api/products/");

    if (searchTerm) {
      // this line auto creates backend search URL like /api/products/?search=RTX
      url.searchParams.set("search", searchTerm);
    }

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }

    products = await response.json();

    renderProducts();

  } catch (error) {
    console.error("Error:", error);
  }
}

getProducts();


// searching event listeners
let searchTimeout;

searchInput.addEventListener("input", () => {
  clearTimeout(searchTimeout);

  searchTimeout = setTimeout(() => {
    getProducts(searchInput.value.trim());
  }, 300);
});



// Generate product cards.
function renderProducts() {

  // Clear existing products
  Object.values(containers).forEach(container => {
    container.innerHTML = "";
  });

  products.forEach((product) => {

    const cardHTML = `
            <article class="card" data-id="${product.id}">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>${product.price} دلار</p>
            </article>
        `;

    containers[product.category].insertAdjacentHTML(
      "beforeend",
      cardHTML
    );

  });

}


/*  HORIZONTAL SCROLL  */

const allContainers = [
  gpuContainer,
  cpuContainer,
  ramContainer,
  monitorContainer
];

allContainers.forEach((container) => {

  container.addEventListener("wheel", (event) => {
    event.preventDefault();
    container.scrollLeft += event.deltaY;
  }, { passive: false });

});


/*  CART DATA  */
// Load saved cart from localStorage.
let cart = [];

try {

  const savedCart = JSON.parse(
    localStorage.getItem("svm-cart")
  );

  if (Array.isArray(savedCart)) {
    cart = savedCart.filter((item) => {
      const validProduct = products.find(
        (product) => product.id === item.id
      );

      return (
        validProduct &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0
      );

    }).map((item) => {
      const product = products.find(
        (product) => product.id === item.id
      );

      return {
        ...product,
        quantity: item.quantity
      };

    });

  }

} catch (error) {
  console.error("Could not load cart:", error);
  cart = [];

}


/*  SAVE CART  */

function saveCart() {

  localStorage.setItem(
    "svm-cart",
    JSON.stringify(cart)
  );

}


// add to cart popup
const toast = document.querySelector("#toast");
let toastTimeout;

function showToast() {
  toast.classList.add("show");

  clearTimeout(toastTimeout);

  toastTimeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 1000);
}


/*  ADD TO CART  */

// Event delegation for all product categories.

document.querySelector(".products-container")
  .addEventListener("click", (event) => {

    const card = event.target.closest(".card");
    if (!card) return;
    const productId = Number(card.dataset.id);
    const existingProduct = cart.find(
      (item) => item.id === productId
    );

    if (existingProduct) {
      existingProduct.quantity++;
    } else {

      const product = products.find(
        (item) => item.id === productId
      );

      if (!product) return;

      cart.push({
        ...product,
        quantity: 1
      });

    }

    renderCart();
    showToast();
    addToCartSound.currentTime = 0;
    addToCartSound.play();

  });





/*  RENDER CART  */

function renderCart() {

  cartItems.innerHTML = "";


  // Empty cart message.

  if (cart.length === 0) {

    cartItems.innerHTML = `
      <p class="empty-cart">
        سبد خرید شما خالی است!
      </p>
    `;

  }


  // Generate cart items.

  cart.forEach((product) => {

    const cartItemHTML = `
      <article class="cart-item" data-id="${product.id}">
        <img src="${product.image}" alt="${product.name}">
        <div class="cart-item-info">
          <h3>${product.name}</h3>
          <p>${product.price} دلار</p>
          <div class="quantity-controls">
            <button
              class="quantity-btn"
              data-action="increase"
              aria-label="افزایش تعداد">
              +
            </button>

            <span>${product.quantity}</span>

            <button
              class="quantity-btn"
              data-action="decrease"
              aria-label="کاهش تعداد">
              -
            </button>

          </div>

        </div>

        <button
          class="remove-item"
          data-action="remove"
          aria-label="حذف محصول">
          &times;
        </button>

      </article>

    `;

    cartItems.insertAdjacentHTML(
      "beforeend",
      cartItemHTML
    );

  });


  updateCartTotal();

  updateCartCount();

  saveCart();

}


/*  CART BUTTON HANDLING  */

cartItems.addEventListener("click", (event) => {

  const button = event.target.closest("button");

  if (!button) return;

  const cartItem = button.closest(".cart-item");

  if (!cartItem) return;

  const productId = Number(cartItem.dataset.id);

  const product = cart.find(
    (item) => item.id === productId
  );

  if (!product) return;

  const action = button.dataset.action;


  // Increase quantity.

  if (action === "increase") {

    product.quantity++;

  }


  // Decrease quantity.

  else if (action === "decrease") {

    product.quantity--;

    if (product.quantity <= 0) {

      cart = cart.filter(
        (item) => item.id !== productId
      );

    }

  }


  // Remove product completely.

  else if (action === "remove") {

    cart = cart.filter(
      (item) => item.id !== productId
    );

  }


  renderCart();

});


/*  UPDATE TOTAL PRICE  */

function updateCartTotal() {

  const total = cart.reduce((sum, product) => {

    return sum + product.price * product.quantity;

  }, 0);

  cartTotal.textContent = total.toLocaleString("fa-IR");

}


/*  UPDATE CART COUNT  */

function updateCartCount() {

  const totalItems = cart.reduce((sum, product) => {

    return sum + product.quantity;

  }, 0);

  cartCount.textContent = totalItems.toLocaleString("fa-IR");

}


/*  CHECKOUT  */

checkoutBtn.addEventListener("click", () => {

  if (cart.length === 0) {

    alert("سبد خرید شما خالی است!");

    return;

  }


  const total = cart.reduce((sum, product) => {

    return sum + product.price * product.quantity;

  }, 0);


  const confirmed = confirm(

    `مجموع خرید شما: ${total.toLocaleString("fa-IR")} دلار\nآیا ادامه می‌دهید؟`

  );


  if (confirmed) {

    alert("خرید آزمایشی با موفقیت انجام شد!");

    cart = [];

    renderCart();

    closeCartSidebar();

  }

});


/*  INITIALIZE CART  */

// Render saved cart when the page loads.

renderCart();

async function checkAuthStatus() {
  const authLink = document.getElementById("auth-link");
  const logoutButton = document.getElementById("logout-button");
  const token = sessionStorage.getItem("authToken");

  if (!token) {
    return;
  }

  try {
    const response = await fetch(
      "http://127.0.0.1:8000/api/users/profile/",
      {
        method: "GET",
        headers: {
          Authorization: `Token ${token}`
        }
      }
    );

    const data = await response.json();

    if (response.ok) {
      authLink.textContent = data.full_name;
      authLink.href = "#";

      logoutButton.hidden = false;
      logoutButton.addEventListener("click", logoutUser);

      console.log("User is authenticated:", data);
    } else {
      sessionStorage.removeItem("authToken");
    }

  } catch (error) {
    console.error("Could not verify authentication:", error);
  }
}

checkAuthStatus();

async function logoutUser(event) {
  event.preventDefault();

  const token = sessionStorage.getItem("authToken");

  try {
    const response = await fetch(
      "http://127.0.0.1:8000/api/users/logout/",
      {
        method: "POST",
        headers: {
          "Authorization": `Token ${token}`
        }
      }
    );

    if (response.ok) {
      sessionStorage.removeItem("authToken");

      console.log("Logout successful!");

      window.location.reload();
    } else {
      console.log("Logout failed:", await response.json());
    }

  } catch (error) {
    console.error("Logout request failed:", error);
  }
}

