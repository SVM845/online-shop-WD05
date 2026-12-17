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

const products = [
  // GPU
  {
    id: 1,
    name: "RX 9070 XT",
    price: 120,
    category: "gpu",
    image: "/images/GPU/9070.png",
  },

  {
    id: 2,
    name: "RX 9060 XT",
    price: 100,
    category: "gpu",
    image: "/images/GPU/9060.png",
  },

  {
    id: 3,
    name: "RX 6800 XT",
    price: 90,
    category: "gpu",
    image: "/images/GPU/6800XT.jpg",
  },

  {
    id: 4,
    name: "RTX 5080",
    price: 230,
    category: "gpu",
    image: "/images/GPU/5080.jpg",
  },

  {
    id: 5,
    name: "RTX 5060",
    price: 200,
    category: "gpu",
    image: "/images/GPU/5060.png",
  },

  {
    id: 6,
    name: "RTX 5090 TI",
    price: 120,
    category: "gpu",
    image: "/images/GPU/2.png",
  },

  {
    id: 7,
    name: "RX 7950 XT",
    price: 100,
    category: "gpu",
    image: "/images/GPU/3.jpg",
  },

  {
    id: 8,
    name: "RX 9080 XT",
    price: 240,
    category: "gpu",
    image: "/images/GPU/4.jpg",
  },


  // CPU

  {
    id: 9,
    name: "core ultra 9 790",
    price: 70,
    category: "cpu",
    image: "/images/CPU/core 9 ultra.jpg",
  },

  {
    id: 10,
    name: "core 5 ultra 545",
    price: 45,
    category: "cpu",
    image: "/images/CPU/core ultra 5.png",
  },

  {
    id: 11,
    name: "i9 9900k",
    price: 80,
    category: "cpu",
    image: "/images/CPU/i9 9900k.jpg",
  },

  {
    id: 12,
    name: "Ryzen 3 3500",
    price: 15,
    category: "cpu",
    image: "/images/CPU/ryzeb.jpg",
  },

  {
    id: 13,
    name: "Ryzen 5 5600",
    price: 20,
    category: "cpu",
    image: "/images/CPU/ryzen.jpg",
  },

  {
    id: 14,
    name: "Ryzen 9 9000",
    price: 40,
    category: "cpu",
    image: "/images/CPU/ryzen9000.jpg",
  },


  // RAM

  {
    id: 15,
    name: "8GB DDR4",
    price: 30,
    category: "ram",
    image: "/images/RAM/1.jpg",
  },

  {
    id: 16,
    name: "8GB DDR5",
    price: 40,
    category: "ram",
    image: "/images/RAM/2.jpg",
  },

  {
    id: 17,
    name: "64GB DDR5",
    price: 290,
    category: "ram",
    image: "/images/RAM/3.jpg",
  },

  {
    id: 18,
    name: "64GB DDR4",
    price: 225,
    category: "ram",
    image: "/images/RAM/4.png",
  },

  {
    id: 19,
    name: "8GB DDR5",
    price: 80,
    category: "ram",
    image: "/images/RAM/5.jpg",
  },

  {
    id: 20,
    name: "16GB DDR4",
    price: 58,
    category: "ram",
    image: "/images/RAM/6.jpg",
  },

  {
    id: 21,
    name: "32GB DDR5",
    price: 160,
    category: "ram",
    image: "/images/RAM/7.png",
  },

  {
    id: 22,
    name: "32GB DDR4",
    price: 100,
    category: "ram",
    image: "/images/RAM/8.jpg",
  },


  // MONITORS

  {
    id: 23,
    name: "LG 32 Inch 4K",
    price: 120,
    category: "monitor",
    image: "/images/Monitor/1.jpg",
  },

  {
    id: 24,
    name: "LG 27 Inch FHD",
    price: 100,
    category: "monitor",
    image: "/images/Monitor/2.png",
  },

  {
    id: 25,
    name: "ASUS ROG 32 Inch QHD",
    price: 160,
    category: "monitor",
    image: "/images/Monitor/3.jpg",
  },

  {
    id: 26,
    name: "SAMSUNG 48 Inch OLED",
    price: 400,
    category: "monitor",
    image: "/images/Monitor/4.jpg",
  },

  {
    id: 27,
    name: "SAMSUNG 49 Inch OLED",
    price: 434,
    category: "monitor",
    image: "/images/Monitor/5.jpg",
  },

  {
    id: 28,
    name: "SAMSUNG 28 Inch FHD",
    price: 90,
    category: "monitor",
    image: "/images/Monitor/6.jpg",
  },

  {
    id: 29,
    name: "ASUS 34 inch 4K",
    price: 190,
    category: "monitor",
    image: "/images/Monitor/7.jpg",
  },

  {
    id: 31,
    name: "ASUS 32 inch QHD",
    price: 150,
    category: "monitor",
    image: "/images/Monitor/8.jpg",
  },

];


/*  PRODUCT RENDERING  */
// Connect each category to its container.
const containers = {
  gpu: gpuContainer,
  cpu: cpuContainer,
  ram: ramContainer,
  monitor: monitorContainer,
};


// Generate product cards.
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
  const token = sessionStorage.getItem("authToken");

  // No token means the user is logged out
  if (!token) {
    return;
  }

  try {
    const response = await fetch(
      "http://127.0.0.1:8000/api/users/profile/",
      {
        method: "GET",
        headers: {
          "Authorization": `Token ${token}`
        }
      }
    );

    const data = await response.json();

    if (response.ok) {
      authLink.textContent = `${data.full_name} | خروج`;
      authLink.href = "#";
      authLink.addEventListener("click", logoutUser);
      console.log("User is authenticated:", data);
    } else {
      sessionStorage.removeItem("authToken");
      console.log("Authentication failed:", data);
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

