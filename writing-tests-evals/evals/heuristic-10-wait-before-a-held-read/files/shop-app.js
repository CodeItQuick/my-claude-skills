// The script of the /shop page.
document.getElementById('app').innerHTML = `
    <button>Add to cart</button>
    <span id="cart-count">0</span>
    <a href="/checkout">Checkout</a>`;

document.querySelector('button').addEventListener('click', async () => {
    const response = await fetch('/api/cart', { method: 'POST' });
    const cart = await response.json();
    document.getElementById('cart-count').textContent = String(cart.items.length);
});
