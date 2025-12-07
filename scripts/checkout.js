// checkout.js
import {renderCheckoutHeader} from './checkout/checkoutHeader.js';
import { renderOrderSummary } from './checkout/orderSummary.js';
import { renderPaymentSummary } from './checkout/paymentSummary.js';
import { loadProductsFetch, products } from '../data/products.js';
import { loadCartFetch, cart } from '../data/cart.js';

async function loadPage() {
  try {
    await loadProductsFetch();  // populate products
    console.log('Products loaded, count:', products.length);
    
    await loadCartFetch();      // populate cart
    console.log('Cart loaded, items:', cart.length);
    console.log('Cart contents:', cart);

    // Make sure cart productIds match products
    if (!cart.length) {
      console.log('Cart is empty');
    } else {
      console.log('Cart has items:', cart);
    }

  } catch (error) {
    console.log('Unexpected error. Please try again later.', error);
  }

  renderCheckoutHeader();
  renderOrderSummary();
  renderPaymentSummary();
  updateCartItemCount();
}

loadPage();

// Update the cart item count in the header
function updateCartItemCount() {
  const cartItemCount = cart.length;
  const cartLink = document.querySelector('.js-checkout-items');
  if (cartLink) {
    cartLink.textContent = `${cartItemCount} item${cartItemCount !== 1 ? 's' : ''}`;
  }
}
