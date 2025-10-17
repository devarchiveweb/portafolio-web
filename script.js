document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  const cartIcon = document.querySelector('.cart-icon');
  const cartPanel = document.getElementById('cartPanel');
  const cartItemsList = cartPanel.querySelector('.cart-items');
  const cartTotalElement = cartPanel.querySelector('.cart-total');
  let cartItems = [];

  cartIcon.addEventListener('click', () => {
    cartPanel.classList.toggle('active');
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const producto = form.producto.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !email.includes('@')) {
      alert('Por favor, completa nombre y email válido.');
      return;
    }

    const itemsText = cartItems.map(item => `${item.name} - ${item.price} MXN`).join('\n');
    const whatsappMessage = `Nombre: ${encodeURIComponent(name)}\nEmail: ${encodeURIComponent(email)}\nProducto: ${encodeURIComponent(producto || 'No especificado')}\nMensaje: ${encodeURIComponent(message || 'Sin mensaje')}\nProductos:\n${encodeURIComponent(itemsText)}\nTotal: ${encodeURIComponent(cartTotalElement.textContent.replace('Total: ', ''))}`;
    const whatsappUrl = `https://wa.me/4771915352?text=${whatsappMessage}`;

    window.open(whatsappUrl, '_blank');
    form.reset();
    cartItems = [];
    updateCart();
  });

  const addButtons = document.querySelectorAll('.add-to-cart');
  addButtons.forEach(button => {
    button.addEventListener('click', () => {
      const product = button.closest('.product');
      const name = product.querySelector('h3').textContent;
      const priceText = product.querySelector('.price').textContent;
      const price = parseFloat(priceText.replace('$', '').replace(' MXN', '').replace(',', ''));

      if (!isNaN(price)) {
        cartItems.push({ name, price });
        updateCart();
      } else {
        alert('Error al calcular el precio.');
      }
    });
  });

  function updateCart() {
    cartItemsList.innerHTML = '';
    let total = 0;
    cartItems.forEach(item => {
      total += item.price;
      const li = document.createElement('li');
      li.textContent = `${item.name} - ${item.price} MXN`;
      cartItemsList.appendChild(li);
    });
    cartTotalElement.textContent = `Total: ${total.toFixed(2)} MXN`;
  }
});