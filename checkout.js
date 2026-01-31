// Checkout page functionality

document.addEventListener('DOMContentLoaded', function() {
  loadCartItems();
  generateQRCode();
  setupFormSubmission();
});

// Load cart items from localStorage and display them
function loadCartItems() {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  const orderItemsContainer = document.getElementById('orderItems');
  let subtotal = 0;

  if (cart.length === 0) {
    orderItemsContainer.innerHTML = '<p>Your cart is empty</p>';
    document.getElementById('subtotal').textContent = '₹0';
    document.getElementById('finalTotal').textContent = '₹0';
    return;
  }

  orderItemsContainer.innerHTML = '';
  cart.forEach(item => {
    const itemTotal = item.price * item.quantity;
    subtotal += itemTotal;

    const itemElement = document.createElement('div');
    itemElement.className = 'order-item';
    itemElement.innerHTML = `
      <div class="item-details">
        <span class="item-name">${item.name}</span>
        <span class="item-qty">x${item.quantity}</span>
      </div>
      <span class="item-price">₹${itemTotal}</span>
    `;
    orderItemsContainer.appendChild(itemElement);
  });

  document.getElementById('subtotal').textContent = `₹${subtotal}`;
  document.getElementById('finalTotal').textContent = `₹${subtotal}`;
}

// Generate QR code for payment
function generateQRCode() {
  const qrContainer = document.getElementById('qrCodeContainer');
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  let total = 0;
  
  cart.forEach(item => {
    total += item.price * item.quantity;
  });

  // UPI payment string format
  // upi://pay?pa=upiaddress@bank&pn=NAME&am=AMOUNT&tn=DESCRIPTION
  const upiString = `upi://pay?pa=adherbals@upi&pn=AD%20Herbals&am=${total}&tn=AD%20Herbals%20Purchase`;

  // Clear previous QR code if exists
  qrContainer.innerHTML = '';

  // Generate new QR code
  new QRCode(qrContainer, {
    text: upiString,
    width: 250,
    height: 250,
    colorDark: '#5b7c4d',
    colorLight: '#ffffff',
    correctLevel: QRCode.CorrectLevel.H
  });
}

// Setup form submission
function setupFormSubmission() {
  const form = document.getElementById('checkoutForm');
  
  form.addEventListener('submit', function(e) {
    e.preventDefault();

    // Get form data
    const fullName = document.getElementById('fullName').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const address = document.getElementById('address').value;

    // Validate form
    if (!fullName || !email || !phone || !address) {
      alert('Please fill in all required fields');
      return;
    }

    // Get cart total
    const finalTotal = document.getElementById('finalTotal').textContent;

    // Generate order ID
    const orderId = 'ORD' + Date.now();

    // Store order details
    const orderData = {
      orderId: orderId,
      fullName: fullName,
      email: email,
      phone: phone,
      address: address,
      total: finalTotal,
      timestamp: new Date().toISOString(),
      cart: JSON.parse(localStorage.getItem('cart')) || []
    };

    localStorage.setItem('lastOrder', JSON.stringify(orderData));

    // Show confirmation
    showOrderConfirmation(orderId, finalTotal);

    // Clear cart
    localStorage.removeItem('cart');
  });
}

// Show order confirmation
function showOrderConfirmation(orderId, amount) {
  const formWrapper = document.querySelector('.checkout-form-wrapper');
  const confirmationDiv = document.getElementById('orderConfirmation');

  formWrapper.style.display = 'none';
  confirmationDiv.classList.remove('hidden');

  document.getElementById('confirmOrderId').textContent = orderId;
  document.getElementById('confirmAmount').textContent = amount;
}

// Utility function to format price
function formatPrice(price) {
  return '₹' + price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
