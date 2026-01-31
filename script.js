const cart = [];

const products = {
  "lip-balm": { name: "Herbal Lip Balm", price: 299 },
  shampoo: { name: "Herbal Nourish Shampoo", price: 599 },
  "hair-oil": { name: "Intense Repair Hair Oil", price: 799 },
  "face-wash": { name: "Clarifying Herbal Face Wash", price: 499 },
  "body-lotion": { name: "Herbal Body Lotion", price: 449 },
  combo: { name: "Ritual Combo Pack", price: 899 },
};

const cartButton = document.getElementById("cartButton");
const cartPanel = document.getElementById("cartPanel");
const cartBackdrop = document.getElementById("cartBackdrop");
const closeCartButton = document.getElementById("closeCart");
const cartCountEl = document.getElementById("cartCount");
const cartItemsEl = document.getElementById("cartItems");
const cartTotalEl = document.getElementById("cartTotal");

function formatPrice(value) {
  if (typeof value !== "number") return value;
  return "₹" + value.toLocaleString("en-IN", { maximumFractionDigits: 0 });
}

function openCart() {
  cartPanel.classList.add("open");
  cartBackdrop.classList.add("open");
  cartPanel.setAttribute("aria-hidden", "false");
}

function closeCart() {
  cartPanel.classList.remove("open");
  cartBackdrop.classList.remove("open");
  cartPanel.setAttribute("aria-hidden", "true");
}

function updateCartUI() {
  cartItemsEl.innerHTML = "";

  if (cart.length === 0) {
    cartItemsEl.innerHTML = "<p>Your cart is empty.</p>";
  } else {
    cart.forEach((item, index) => {
      const row = document.createElement("div");
      row.className = "cart-item";
      row.innerHTML = `
        <span>${item.name} × ${item.quantity}</span>
        <span>${formatPrice(item.price * item.quantity)}</span>
      `;
      cartItemsEl.appendChild(row);
    });
  }

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0
  );

  cartCountEl.textContent = totalItems;
  cartTotalEl.textContent = formatPrice(totalPrice);

  // Update localStorage
  localStorage.setItem('cart', JSON.stringify(cart));
}

function addToCart(productId) {
  const product = products[productId];
  if (!product) return;

  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ id: productId, name: product.name, price: product.price, quantity: 1 });
  }

  updateCartUI();
}

function initCart() {
  // Load cart from localStorage
  const savedCart = localStorage.getItem('cart');
  if (savedCart) {
    try {
      cart.push(...JSON.parse(savedCart));
    } catch (e) {
      console.error('Error loading cart from localStorage', e);
    }
  }

  if (cartButton) {
    cartButton.addEventListener("click", openCart);
  }

  if (closeCartButton) {
    closeCartButton.addEventListener("click", closeCart);
  }

  if (cartBackdrop) {
    cartBackdrop.addEventListener("click", closeCart);
  }

  document.querySelectorAll(".add-to-cart").forEach((button) => {
    button.addEventListener("click", () => {
      const card = button.closest(".product-card");
      const productId = card?.getAttribute("data-product-id");
      if (productId) {
        addToCart(productId);
        openCart();
      }
    });
  });

  updateCartUI();
}

function initViewDetails() {
  document.querySelectorAll(".view-details").forEach((button) => {
    button.addEventListener("click", () => {
      const targetId = button.getAttribute("data-target");
      if (!targetId) return;
      const section = document.getElementById(targetId);
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
}

function initYear() {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear().toString();
  }
}

window.addEventListener("DOMContentLoaded", () => {
  initCart();
  initViewDetails();
  initYear();
});
