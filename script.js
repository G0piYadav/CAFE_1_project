const cartCount = document.getElementById('cart-count');
const buttons = document.querySelectorAll('.menu-item button');
const form = document.querySelector('.form');
const formStatus = document.getElementById('form-status');
const offerButton = document.getElementById('special-offer-btn');
const offerMessage = document.getElementById('offer-message');
const year = document.getElementById('year');
const cartItemsList = document.getElementById('cart-items');
const cartEmpty = document.getElementById('cart-empty');

const cartItems = [];

function renderCart() {
  if (!cartItemsList || !cartEmpty) return;

  if (cartItems.length === 0) {
    cartEmpty.style.display = 'block';
    cartItemsList.innerHTML = '';
    return;
  }

  cartEmpty.style.display = 'none';
  cartItemsList.innerHTML = cartItems
    .map((item) => `<li>${item.name} × ${item.quantity}</li>`)
    .join('');
}

buttons.forEach((button) => {
  button.textContent = 'Add to Cart';

  button.addEventListener('click', () => {
    const itemName = button.closest('.menu-item')?.querySelector('h3')?.textContent.trim() || 'Coffee item';
    const existingItem = cartItems.find((item) => item.name === itemName);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cartItems.push({ name: itemName, quantity: 1 });
    }

    const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCount) {
      cartCount.textContent = totalItems;
    }

    button.textContent = 'Added ✓';
    button.disabled = true;

    if (formStatus) {
      formStatus.textContent = `${itemName} added to your cart!`;
    }

    renderCart();
  });
});

if (offerButton && offerMessage) {
  offerButton.addEventListener('click', () => {
    offerMessage.textContent = 'Today’s special: 10% off any iced coffee!';
  });
}

if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (formStatus) {
      formStatus.textContent = 'Thanks for reaching out! We will contact you soon.';
    }
    form.reset();
  });
}

if (year) {
  year.textContent = new Date().getFullYear();
}

renderCart();
