// ---- Same data as techshop_order_system.js ----
  const catalog = [
    { id: 101, name: "Wireless Mouse",      price: 1200, stock: 8  },
    { id: 102, name: "Mechanical Keyboard", price: 4500, stock: 0  },
    { id: 103, name: "USB-C Cable",         price: 600,  stock: 25 },
    { id: 104, name: "Laptop Stand",        price: 2200, stock: 4  },
    { id: 105, name: "1080p Webcam",        price: 3800, stock: 0  },
    { id: 106, name: "Headphones",          price: 5500, stock: 12 },
  ];

  // The cart starts empty: { productId, qty }
  let cart = [];

  const productsEl = document.getElementById('products');
  const cartEl     = document.getElementById('cart');
  const totalEl    = document.getElementById('total');
  const filterNote = document.getElementById('filter-note');

  // STEP 1 — filter(): show only in-stock products
  function renderProducts() {
    const inStock = catalog.filter(p => p.stock > 0);
    const hidden  = catalog.length - inStock.length;

    // map-style render: build a card for each in-stock product
    productsEl.innerHTML = inStock.map(p => `
      <div class="card">
        <div class="name">${p.name}</div>
        <div class="stock">${p.stock} in stock</div>
        <div class="price">Rs.${p.price}</div>
        <button class="add-btn" onclick="addToCart(${p.id})">Add to cart</button>
      </div>
    `).join('');

    filterNote.innerHTML = `filter() kept <b>${inStock.length}</b> of ${catalog.length} products · ${hidden} sold-out hidden`;
  }

  // STEP 2 — find(): turn an id into the full product, then add to cart
  function addToCart(productId) {
    const product = catalog.find(p => p.id === productId);   // find()
    const existing = cart.find(item => item.productId === productId);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ productId: product.id, qty: 1 });
    }
    renderCart();
  }

  function removeFromCart(productId) {
    cart = cart.filter(item => item.productId !== productId); // filter()
    renderCart();
  }

  // STEPS 3–5 — map() builds line items, reduce() totals, forEach() prints
  function renderCart() {
    if (cart.length === 0) {
      cartEl.innerHTML = '<p class="empty">Your cart is empty — add a product to begin.</p>';
      totalEl.textContent = 'Rs.0';
      return;
    }

    // map(): each cart entry -> a detailed line item
    const lineItems = cart.map(item => {
      const product = catalog.find(p => p.id === item.productId);
      return {
        id: product.id,
        name: product.name,
        qty: item.qty,
        subtotal: product.price * item.qty,
      };
    });

    // reduce(): collapse all subtotals into one number
    const total = lineItems.reduce((sum, item) => sum + item.subtotal, 0);

    // forEach(): print one row per line item
    cartEl.innerHTML = '';
    lineItems.forEach(item => {
      cartEl.insertAdjacentHTML('beforeend', `
        <div class="line">
          <span><span class="l-name">${item.name}</span><span class="l-qty">x${item.qty}</span></span>
          <span><span class="l-sub">Rs.${item.subtotal}</span>
          <button class="rm" onclick="removeFromCart(${item.id})" title="Remove">×</button></span>
        </div>
      `);
    });

    totalEl.textContent = 'Rs.' + total;
  }

  renderProducts();
  renderCart();
