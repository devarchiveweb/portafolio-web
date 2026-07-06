document.addEventListener('DOMContentLoaded', () => {
  const PHONE_NUMBER = '524771915352';

  const products = [
    { id:'anillo-15-oro', name:'Anillo de 15 en oro', category:['oro','anillos','kids'], price:6200, image:'assets/anillos/anillo_de_15_en_oro.png', badge:'15 años', description:'Anillo elegante para quinceañera con acabado dorado y piedra brillante.' },
    { id:'anillo-compromiso-oro-diamante', name:'Anillo de compromiso dorado con diamante', category:['oro','anillos','compromiso'], price:8900, image:'assets/anillos/anillo_de_compromiso_dorado_con_diamante.png', badge:'Compromiso', description:'Anillo dorado con diamante central, ideal para una propuesta especial.' },
    { id:'anillo-oro-cristal-compromiso', name:'Anillo de compromiso en oro', category:['oro','anillos','compromiso'], price:7600, image:'assets/anillos/anillo_oro_cristal_de_compromiso.png', badge:'Oro', description:'Diseño clásico en oro con cristal central y presencia elegante.' },
    { id:'anillo-oro-diamante', name:'Anillo de oro con diamante', category:['oro','anillos','compromiso'], price:8900, image:'assets/anillos/anillo_oro_diamante.png', badge:'Diamante', description:'Acabado brillante con piedra central para un estilo refinado.' },
    { id:'anillo-oro-entrelazado', name:'Anillo de oro entrelazado', category:['oro','anillos'], price:5200, image:'assets/anillos/anillo_oro_entrelazado.png', badge:'Oro', description:'Pieza moderna con líneas entrelazadas para un look distinguido.' },
    { id:'anillo-oro-juvenil-diamante', name:'Anillo juvenil con diamante grande', category:['oro','anillos'], price:6800, image:'assets/anillos/anillo_oro_juvenil_diamante_grande.png', badge:'Brillo', description:'Diseño llamativo con piedra grande y acabado dorado premium.' },
    { id:'anillo-plata-cristal-compromiso', name:'Anillo de compromiso en plata', category:['plata','anillos','compromiso'], price:2400, image:'assets/anillos/anillo_plata_cristal_de_compromiso.png', badge:'Plata 925', description:'Opción refinada en plata con cristal central para compromiso.' },
    { id:'anillo-plata-cristales', name:'Anillo de plata con cristales', category:['plata','anillos'], price:1800, image:'assets/anillos/anillo_plata_cristales.png', badge:'Cristales', description:'Diseño brillante en plata para uso diario o eventos especiales.' },
    { id:'anillo-sello-oro', name:'Anillo de sello en oro', category:['oro','anillos','hombre'], price:6100, image:'assets/anillos/anillo_sello_oro.png', badge:'Sello', description:'Anillo de presencia fuerte con diseño tipo sello y acabado premium.' },
    { id:'anillos-oro-boda-cristales', name:'Anillos de boda en oro con cristales', category:['oro','anillos','boda'], price:8200, image:'assets/anillos/anillos_oro_boda_cristales.png', badge:'Boda', description:'Par de argollas en oro con detalles brillantes para ceremonia especial.' },
    { id:'anillos-oro-boda-premium', name:'Anillos de boda premium en oro', category:['oro','anillos','boda'], price:9300, image:'assets/anillos/anillos_oro_boda_premium.png', badge:'Premium', description:'Argollas de boda con diseño de alta presencia y acabado elegante.' },
    { id:'anillos-oro-boda-sencillos', name:'Anillos de boda sencillos en oro', category:['oro','anillos','boda'], price:6900, image:'assets/anillos/anillos_oro_boda_sencillos.png', badge:'Clásico', description:'Argollas clásicas en oro para parejas que buscan elegancia discreta.' },
    { id:'anillos-plata-boda-diamantes', name:'Anillos de boda en plata con diamantes', category:['plata','anillos','boda'], price:3900, image:'assets/anillos/anillos_plata_boda_diamantes.png', badge:'Plata', description:'Par de argollas en plata con detalles brillantes para boda o aniversario.' },
    { id:'anillos-plata-boda-sencillos', name:'Anillos de boda sencillos en plata', category:['plata','anillos','boda'], price:2500, image:'assets/anillos/anillos_plata_boda_sencillos.png', badge:'Minimal', description:'Argollas de plata con diseño limpio, moderno y simbólico.' },

    { id:'aretes-gota-oro-brillantes', name:'Aretes de gota en oro con brillantes', category:['oro','aretes'], price:5600, image:'assets/aretes/aretes_gota_oro_brillantes.png', badge:'Gota', description:'Aretes colgantes con diseño delicado y brillo elegante.' },
    { id:'aretes-largos-oro-diamantes', name:'Aretes largos de lujo oro diamantes', category:['oro','aretes'], price:7600, image:'assets/aretes/aretes_largos_de_lujo_oro_diamantes.png', badge:'Lujo', description:'Pendientes largos con acabado dorado y detalles brillantes.' },
    { id:'aretes-nina-oro-diamantes', name:'Aretes de niña en oro con diamantes', category:['oro','aretes','kids'], price:3600, image:'assets/aretes/aretes_niña_oro_con_diamantes.png', badge:'Kids', description:'Diseño delicado para niñas con brillo elegante y tamaño cómodo.' },
    { id:'aretes-oro-10k-nudo', name:'Aretes de oro 10K tipo nudo', category:['oro','aretes'], price:3200, image:'assets/aretes/aretes_oro_10k_nudo.png', badge:'10K', description:'Aretes tipo nudo con acabado cálido para uso diario elegante.' },
    { id:'aretes-oro-14k-elegantes', name:'Aretes de oro 14K elegantes', category:['oro','aretes'], price:4700, image:'assets/aretes/aretes_oro_14k_elegantes.png', badge:'14K', description:'Diseño refinado en oro 14K para ocasiones especiales.' },
    { id:'aretes-oro-diamantes', name:'Aretes de oro con diamantes', category:['oro','aretes'], price:6800, image:'assets/aretes/aretes_oro_diamantes.png', badge:'Diamante', description:'Aretes con brillo destacado y apariencia de joyería fina.' },
    { id:'aretes-oro-premium', name:'Aretes premium de oro con diamantes', category:['oro','aretes'], price:7200, image:'assets/aretes/aretes_oro_premium_diamantes.png', badge:'Premium', description:'Aretes de lujo con diseño sofisticado y detalles brillantes.' },
    { id:'aretes-plata-diamantes', name:'Aretes de plata con diamantes', category:['plata','aretes'], price:4200, image:'assets/aretes/aretes_plata_con_diamantes.png', badge:'Plata', description:'Aretes de plata con diamantes para un brillo limpio y elegante.' },
    { id:'aretes-plata-nudo', name:'Aretes de plata tipo nudo', category:['plata','aretes'], price:1900, image:'assets/aretes/aretes_plata_nudo.png', badge:'Plata 925', description:'Aretes en plata con diseño tipo nudo, sobrios y elegantes.' },
    { id:'pendientes-diamantes-oro-amarillo', name:'Pendientes de diamantes en oro amarillo', category:['oro','aretes'], price:7900, image:'assets/aretes/pendientes_de_diamantes_en_oro_amarillo.png', badge:'Diamante', description:'Pendientes de oro amarillo con diamantes y acabado premium.' },
    { id:'pendientes-oro-diamantes', name:'Pendientes de oro con diamantes', category:['oro','aretes'], price:7600, image:'assets/aretes/pendientes_de_oro_con_diamantes.png', badge:'Oro', description:'Pendientes elegantes con diseño luminoso para eventos especiales.' },
    { id:'arracadas-oro-pulidas', name:'Arracadas de oro pulidas', category:['oro','aretes','arracadas'], price:4300, image:'assets/arracadas/arracadas_oro_pulidas.png', badge:'Arracadas', description:'Arracadas de oro con acabado pulido y estilo atemporal.' },
    { id:'arracadas-plata-pulidas', name:'Arracadas de plata pulidas', category:['plata','aretes','arracadas'], price:1700, image:'assets/arracadas/arracadas_plata_pulidas.png', badge:'Plata', description:'Arracadas en plata con brillo limpio y diseño versátil.' },

    { id:'brazalete-oro-lujo-diamantes', name:'Brazalete de oro de lujo con diamantes', category:['oro','pulseras'], price:9800, image:'assets/brazaletes/brazalete_oro_de_lujo_diamantes.png', badge:'Lujo', description:'Brazalete dorado con detalles brillantes para una presencia premium.' },
    { id:'brazalete-oro-pave', name:'Brazalete de oro con pavé', category:['oro','pulseras'], price:8300, image:'assets/brazaletes/brazalete_oro_pave.png', badge:'Pavé', description:'Brazalete de oro con detalles brillantes para un estilo sofisticado.' },
    { id:'pulsera-oro-circulos', name:'Pulsera de oro brillante con círculos', category:['oro','pulseras'], price:5600, image:'assets/pulseras/pulsera_de_oro_brillante_circulos.png', badge:'Oro', description:'Pulsera de oro con detalles circulares y brillo elegante.' },
    { id:'pulsera-hombre-oro', name:'Pulsera para hombre en oro', category:['oro','pulseras','hombre'], price:7200, image:'assets/pulseras/pulsera_hombre_oro.png', badge:'Para él', description:'Pulsera masculina con eslabones dorados y presencia fuerte.' },
    { id:'pulsera-oro-medalla', name:'Pulsera de oro con medalla', category:['oro','pulseras','dijes'], price:5400, image:'assets/pulseras/pulsera_oro_medalla.png', badge:'Medalla', description:'Pulsera de oro con dije tipo medalla, delicada y elegante.' },
    { id:'esclava-oro-sencilla', name:'Esclava de oro sencilla', category:['oro','pulseras','esclavas','personalizados'], price:6500, image:'assets/esclavas/esclava_oro_sencilla.png', badge:'Personalizable', description:'Esclava de oro con placa lisa, ideal para grabar nombre o iniciales.' },
    { id:'esclava-plata-minimalista', name:'Esclava de plata minimalista', category:['plata','pulseras','esclavas','personalizados'], price:2300, image:'assets/esclavas/esclava_plata_minimalista.png', badge:'Plata', description:'Esclava en plata con estilo minimalista, ideal para personalizar.' },

    { id:'cadena-oro-cruz', name:'Cadena de oro con cruz', category:['oro','cadenas','dijes'], price:5900, image:'assets/cadenas/cadena_oro_cruz.png', badge:'Cruz', description:'Cadena de oro con dije de cruz, elegante y significativa.' },
    { id:'cadena-oro-sanjudas', name:'Cadena de oro San Judas', category:['oro','cadenas','dijes'], price:6900, image:'assets/cadenas/cadena_oro_sanjudas.png', badge:'San Judas', description:'Cadena con medalla de San Judas en acabado dorado premium.' },
    { id:'cadena-oro-trenzada', name:'Cadena de oro trenzada', category:['oro','cadenas'], price:6400, image:'assets/cadenas/cadena_oro_trenzada.png', badge:'Trenzada', description:'Cadena de oro con diseño trenzado, brillante y elegante.' },
    { id:'cadena-oro-virgen', name:'Cadena de oro Virgen de Guadalupe', category:['oro','cadenas','dijes'], price:7100, image:'assets/cadenas/cadena_oro_virgen.png', badge:'Virgen', description:'Cadena con medalla religiosa de la Virgen de Guadalupe en dorado.' },
    { id:'cadena-plata-elegante', name:'Cadena de plata elegante', category:['plata','cadenas'], price:2800, image:'assets/cadenas/cadena_plata_elegante.png', badge:'Plata 925', description:'Cadena de plata con acabado limpio, ideal para combinar con dijes.' },

    { id:'collar-oro-minimalista', name:'Collar de oro minimalista y elegante', category:['oro','collares'], price:5200, image:'assets/collares/collar_de_oro_minimalista_y_elegante.png', badge:'Minimal', description:'Collar dorado con diseño limpio para un estilo sofisticado.' },
    { id:'collar-oro-corazon', name:'Collar de oro con corazón', category:['oro','collares','dijes','personalizados'], price:4800, image:'assets/collares/collar_oro_corazon.png', badge:'Regalo', description:'Collar con dije de corazón, ideal para regalo personalizado.' },
    { id:'collar-oro-nudos', name:'Collar de oro con nudos', category:['oro','collares'], price:6200, image:'assets/collares/collar_oro_nudos.png', badge:'Collar', description:'Collar de oro con diseño de nudos y presencia sofisticada.' },
    { id:'collar-ella-oro-blanco', name:'Collar para ella en oro blanco con diamantes', category:['plata','collares','oro-blanco'], price:7600, image:'assets/collares/collar_para_ella_oro_blanco_diamantes.png', badge:'Para ella', description:'Collar de oro blanco con diamantes, elegante y femenino.' },
    { id:'collar-plata-diamantes', name:'Collar de plata con diamantes', category:['plata','collares','dijes'], price:4900, image:'assets/collares/collar_plata_diamantes.png', badge:'Brillo', description:'Collar en plata con detalle brillante para ocasiones especiales.' },
    { id:'dije-oro-san-judas', name:'Dije de oro San Judas', category:['oro','dijes'], price:3600, image:'assets/dijes/dije_oro_san_judas.png', badge:'Dije', description:'Dije religioso de San Judas, solo medalla, sin cadena incluida.' },
    { id:'gargantilla-oro-blanco-diamantes', name:'Gargantilla de oro blanco con diamantes', category:['plata','gargantillas','collares','oro-blanco'], price:8500, image:'assets/gargantillas/gargantilla_oro_blanco_diamantes.png', badge:'Gargantilla', description:'Gargantilla de oro blanco con brillo de diamantes y presencia elegante.' },
    { id:'gargantilla-oro-blanco-diamantes2', name:'Gargantilla de oro blanco premium', category:['plata','gargantillas','collares','oro-blanco'], price:8900, image:'assets/gargantillas/gargantilla_oro_blanco_diamantes2.png', badge:'Premium', description:'Diseño de gargantilla con acabado blanco y detalles brillantes.' },

    { id:'kit-kids-oro-estrellas', name:'Catálogo kids en oro con estrellas', category:['oro','kids','kits'], price:5200, image:'assets/kits_completos/catalogo_kids_oro_estrellas.png', badge:'Kids', description:'Conjunto infantil delicado con detalles de estrellas en tono dorado.' },
    { id:'kit-mujer-oro-completo', name:'Kit mujer oro con reloj, collar, aretes y anillo', category:['oro','kits','relojes','aretes','collares','anillos'], price:18500, image:'assets/kits_completos/kit_mujer_oro_collar_pulsera_aretes_reloj_anillo_diamantes.png', badge:'Kit oro', description:'Set completo para regalo: reloj, collar, aretes y anillo con brillo.' },
    { id:'kit-mujer-oro-collar-pulsera-aretes', name:'Kit mujer oro collar, pulsera y aretes', category:['oro','kits','aretes','collares','pulseras'], price:13600, image:'assets/kits_completos/kit_mujer_oro_collar_pulsera_aretes.png', badge:'Set', description:'Conjunto dorado elegante para elevar cualquier atuendo.' },
    { id:'kit-mujer-oro-reloj-aretes-anillo', name:'Kit mujer oro reloj, aretes y anillo', category:['oro','kits','relojes','aretes','anillos'], price:16200, image:'assets/kits_completos/kit_mujer_oro_collar_reloj_aretes_anillo.png', badge:'Reloj', description:'Kit con reloj dorado, aretes y anillo para una imagen sofisticada.' },
    { id:'kit-mujer-oro-reloj-accesorios', name:'Kit mujer oro reloj y accesorios', category:['oro','kits','relojes'], price:15800, image:'assets/kits_completos/kit_mujer_oro_reloj_y_accesorios.png', badge:'Completo', description:'Set de accesorios dorados con reloj SS Luxury Jewelry.' },
    { id:'kit-mujer-plata-completo', name:'Kit mujer plata collar, aretes, anillo y reloj', category:['plata','kits','relojes','aretes','collares','anillos'], price:14800, image:'assets/kits_completos/kit_mujer_plata_collar_aretes_anillo_reloj.png', badge:'Kit plata', description:'Conjunto plateado con reloj, collar, aretes y anillo para regalo especial.' },

    { id:'mancuernillas-oro', name:'Mancuernillas de oro', category:['oro','mancuernas','hombre'], price:5800, image:'assets/mancuernas/mancuernillas_de_oro.png', badge:'Para él', description:'Mancuernillas doradas con diseño elegante para eventos formales.' },

    { id:'reloj-lujo-oro', name:'Reloj de lujo de oro', category:['oro','relojes'], price:11500, image:'assets/relojs/reloj_de_lujo_de_oro.png', badge:'Reloj', description:'Reloj dorado de lujo con acabado brillante y presencia premium.' },
    { id:'reloj-lujo-fondo-suave', name:'Reloj de lujo en fondo suave', category:['oro','relojes'], price:11800, image:'assets/relojs/reloj_de_lujo_en_fondo_suave.png', badge:'Lujo', description:'Reloj elegante con presentación limpia para colección de lujo.' },
    { id:'reloj-plata-megalujo', name:'Reloj de plata SS Luxury Jewelry megalujo', category:['plata','relojes'], price:12500, image:'assets/relojs/reloj_plata_ss_luxury_jewelry_megalujo.png', badge:'SS', description:'Reloj plateado de lujo con marca SS Luxury Jewelry en la carátula.' },
    { id:'reloj-rectangular-oro-ss', name:'Reloj rectangular oro SS Luxury Jewelry', category:['oro','relojes'], price:11900, image:'assets/relojs/reloj_rectangular_oro_ss_luxury_jewelry.png', badge:'SS', description:'Reloj rectangular dorado con diseño elegante y marca SS Luxury Jewelry.' },
    { id:'reloj-rectangular-plata-ss', name:'Reloj rectangular plata SS Luxury Jewelry', category:['plata','relojes'], price:11200, image:'assets/relojs/reloj_rectangular_plata_ss_luxury_jewelry.png', badge:'SS', description:'Reloj rectangular en plata con carátula sobria y acabado premium.' },
    { id:'reloj-redondo-oro-ss', name:'Reloj redondo oro SS Luxury Jewelry', category:['oro','relojes'], price:12400, image:'assets/relojs/reloj_redondo_oro_ss_luxury_jewelry.png', badge:'SS', description:'Reloj dorado redondo con detalles brillantes y marca en carátula.' },
    { id:'reloj-redondo-plata-ss', name:'Reloj redondo plata SS Luxury Jewelry', category:['plata','relojes'], price:11800, image:'assets/relojs/reloj_redondo_plata_ss_luxury_jewelry.png', badge:'SS', description:'Reloj plateado redondo con diseño fino y presencia elegante.' }
  ];

  const productGrid = document.getElementById('productGrid');
  const filterButtons = document.querySelectorAll('.filter-button');
  const cartButton = document.getElementById('cartButton');
  const closeCart = document.getElementById('closeCart');
  const cartDrawer = document.getElementById('cartDrawer');
  const cartBackdrop = document.getElementById('cartBackdrop');
  const cartItems = document.getElementById('cartItems');
  const cartCount = document.getElementById('cartCount');
  const cartTotal = document.getElementById('cartTotal');
  const quoteCart = document.getElementById('quoteCart');
  const contactForm = document.getElementById('contactForm');
  const productoInteres = document.getElementById('productoInteres');
  const formStatus = document.getElementById('formStatus');
  const toast = document.getElementById('toast');
  const menuToggle = document.querySelector('.menu-toggle');
  const mainNav = document.getElementById('mainNav');
  const year = document.getElementById('year');
  const shortcutCards = document.querySelectorAll('[data-shortcut]');

  let cart = JSON.parse(localStorage.getItem('ss_luxury_cart')) || [];

  const money = new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    maximumFractionDigits: 0
  });

  if (year) year.textContent = new Date().getFullYear();

  function brandify(text) {
    return String(text).replace(/SS Luxury Jewelry/g, '<span class="luxury-wordmark-inline">SS Luxury Jewelry</span>');
  }

  function formatPrice(price) {
    return money.format(price).replace('MX$', '$');
  }

  function saveCart() {
    localStorage.setItem('ss_luxury_cart', JSON.stringify(cart));
  }

  function renderProducts(filter = 'todos') {
    if (!productGrid) return;
    const visibleProducts = filter === 'todos'
      ? products
      : products.filter(product => product.category.includes(filter));

    if (!visibleProducts.length) {
      productGrid.innerHTML = '<p class="empty-cart">No hay productos en esta categoría por ahora.</p>';
      return;
    }

    productGrid.innerHTML = visibleProducts.map(product => `
      <article class="product-card">
        <div class="product-media">
          <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.closest('.product-media').classList.add('image-missing'); this.remove();">
          <span class="badge">${product.badge}</span>
        </div>
        <div class="product-body">
          <h3>${brandify(product.name)}</h3>
          <p>${brandify(product.description)}</p>
          <div class="price">${formatPrice(product.price)}</div>
          <div class="product-actions">
            <button class="add-button" type="button" data-id="${product.id}">
              <i class="fa-solid fa-plus"></i> Agregar
            </button>
            <button class="secondary-button quote-product" type="button" data-id="${product.id}">
              Cotizar
            </button>
          </div>
        </div>
      </article>
    `).join('');
  }

  function renderCart() {
    if (!cartItems || !cartCount || !cartTotal) return;
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    cartCount.textContent = totalItems;
    cartTotal.textContent = formatPrice(total);

    if (cart.length === 0) {
      cartItems.innerHTML = '<p class="empty-cart">Todavía no has agregado piezas. Selecciona productos del catálogo para cotizar.</p>';
      return;
    }

    cartItems.innerHTML = cart.map(item => `
      <article class="cart-item">
        <img src="${item.image}" alt="${item.name}" onerror="this.style.display='none'">
        <div class="cart-item-content">
          <h3>${brandify(item.name)}</h3>
          <p>${formatPrice(item.price)}</p>
          <div class="cart-item-footer">
            <div class="quantity-controls">
              <button type="button" data-action="decrease" data-id="${item.id}" aria-label="Restar ${item.name}">−</button>
              <strong>${item.quantity}</strong>
              <button type="button" data-action="increase" data-id="${item.id}" aria-label="Sumar ${item.name}">+</button>
            </div>
            <button class="remove-button" type="button" data-action="remove" data-id="${item.id}">Eliminar</button>
          </div>
        </div>
      </article>
    `).join('');
  }

  function addToCart(productId) {
    const product = products.find(item => item.id === productId);
    if (!product) return;

    const existing = cart.find(item => item.id === productId);
    if (existing) existing.quantity += 1;
    else cart.push({ ...product, quantity: 1 });

    saveCart();
    renderCart();
    showToast(`${product.name} agregado al carrito`);
  }

  function updateQuantity(productId, action) {
    const item = cart.find(product => product.id === productId);
    if (!item) return;

    if (action === 'increase') item.quantity += 1;
    if (action === 'decrease') item.quantity -= 1;
    if (action === 'remove' || item.quantity <= 0) cart = cart.filter(product => product.id !== productId);

    saveCart();
    renderCart();
  }

  function openCart() {
    if (!cartDrawer || !cartBackdrop || !cartButton) return;
    cartDrawer.classList.add('open');
    cartBackdrop.classList.add('open');
    document.body.classList.add('cart-open');
    cartDrawer.setAttribute('aria-hidden', 'false');
    cartButton.setAttribute('aria-expanded', 'true');
  }

  function closeCartDrawer() {
    if (!cartDrawer || !cartBackdrop || !cartButton) return;
    cartDrawer.classList.remove('open');
    cartBackdrop.classList.remove('open');
    document.body.classList.remove('cart-open');
    cartDrawer.setAttribute('aria-hidden', 'true');
    cartButton.setAttribute('aria-expanded', 'false');
  }

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2200);
  }

  function cartText() {
    if (cart.length === 0) return 'Sin productos agregados al carrito.';
    return cart.map(item => `• ${item.name} x${item.quantity} - ${formatPrice(item.price * item.quantity)}`).join('\n');
  }

  function cartTotalText() {
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    return formatPrice(total);
  }

  function buildWhatsAppUrl(extra = {}) {
    const lines = [
      'Hola, quiero solicitar una cotización de SS Luxury Jewelry.',
      '',
      `Productos seleccionados:\n${cartText()}`,
      `Total estimado: ${cartTotalText()}`
    ];

    if (extra.name) lines.push('', `Nombre: ${extra.name}`);
    if (extra.email) lines.push(`Correo: ${extra.email}`);
    if (extra.producto) lines.push(`Producto de interés: ${extra.producto}`);
    if (extra.message) lines.push(`Mensaje: ${extra.message}`);

    lines.push('', 'También me interesa recibir información sobre el link de pago seguro.');

    return `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
  }

  function activateFilter(filter) {
    filterButtons.forEach(button => {
      button.classList.toggle('active', button.dataset.filter === filter);
    });
    renderProducts(filter);
  }

  filterButtons.forEach(button => {
    button.addEventListener('click', () => activateFilter(button.dataset.filter));
  });

  shortcutCards.forEach(card => {
    card.addEventListener('click', () => {
      const filter = card.dataset.shortcut;
      setTimeout(() => activateFilter(filter), 120);
    });
  });

  productGrid?.addEventListener('click', event => {
    const addButton = event.target.closest('.add-button');
    const quoteButton = event.target.closest('.quote-product');

    if (addButton) addToCart(addButton.dataset.id);

    if (quoteButton) {
      const product = products.find(item => item.id === quoteButton.dataset.id);
      if (product) {
        if (productoInteres) productoInteres.value = product.name;
        window.location.hash = 'contacto';
      }
    }
  });

  cartItems?.addEventListener('click', event => {
    const button = event.target.closest('button[data-action]');
    if (!button) return;
    updateQuantity(button.dataset.id, button.dataset.action);
  });

  cartButton?.addEventListener('click', openCart);
  closeCart?.addEventListener('click', closeCartDrawer);
  cartBackdrop?.addEventListener('click', closeCartDrawer);

  quoteCart?.addEventListener('click', event => {
    event.preventDefault();
    window.open(buildWhatsAppUrl(), '_blank', 'noopener,noreferrer');
  });

  contactForm?.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(contactForm);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const producto = String(data.get('producto') || '').trim();
    const message = String(data.get('message') || '').trim();

    if (!name || !email || !email.includes('@')) {
      if (formStatus) formStatus.textContent = 'Completa tu nombre y un correo válido antes de enviar.';
      return;
    }

    if (formStatus) formStatus.textContent = 'Abriendo WhatsApp con tu cotización...';
    window.open(buildWhatsAppUrl({ name, email, producto, message }), '_blank', 'noopener,noreferrer');
    contactForm.reset();
  });

  menuToggle?.addEventListener('click', () => {
    const isOpen = mainNav?.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(Boolean(isOpen)));
  });

  mainNav?.addEventListener('click', event => {
    if (event.target.tagName === 'A') {
      mainNav.classList.remove('open');
      menuToggle?.setAttribute('aria-expanded', 'false');
    }
  });

  renderProducts();
  renderCart();
});
