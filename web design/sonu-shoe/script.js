let menu = document.querySelector("#menu-bar");
let navbar = document.querySelector(".navbar");

menu.onclick = () => {
  menu.classList.toggle("fa-times");
  navbar.classList.toggle("active");
};

window.onscroll = () => {
  menu.classList.remove("fa-times");
  navbar.classList.remove("active");
};

let slides = document.querySelectorAll(".slide-container");
let index = 0;

function next() {
  slides[index].classList.remove("active");
  index = (index + 1) % slides.length;
  slides[index].classList.add("active");
}

function prev() {
  slides[index].classList.remove("active");
  index = (index - 1 + slides.length) % slides.length;
  slides[index].classList.add("active");
}

document.querySelectorAll(".featured-image-1").forEach((image_1) => {
  image_1.addEventListener("click", () => {
    var src = image_1.getAttribute("src");
    document.querySelector(".big-image-1").src = src;
  });
});

document.querySelectorAll(".featured-image-2").forEach((image_2) => {
  image_2.addEventListener("click", () => {
    var src = image_2.getAttribute("src");
    document.querySelector(".big-image-2").src = src;
  });
});

document.querySelectorAll(".featured-image-3").forEach((image_3) => {
  image_3.addEventListener("click", () => {
    var src = image_3.getAttribute("src");
    document.querySelector(".big-image-3").src = src;
  });
});

// ========================
// Search Functionality
// ========================

function openSearch() {
  const overlay = document.getElementById('searchOverlay');
  const input = document.getElementById('searchInput');

  if (overlay) {
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    setTimeout(() => input.focus(), 100);
  }
}

function closeSearch() {
  const overlay = document.getElementById('searchOverlay');
  const input = document.getElementById('searchInput');
  const results = document.getElementById('searchResults');

  if (overlay) {
    overlay.classList.remove('active');
    document.body.style.overflow = 'auto';
    input.value = '';
    results.innerHTML = '<p class="search-hint">Start typing to search...</p>';
  }
}

function performSearch(query) {
  const results = document.getElementById('searchResults');

  if (!query.trim()) {
    results.innerHTML = '<p class="search-hint">Start typing to search...</p>';
    return;
  }

  const searchTerm = query.toLowerCase();
  const matchedProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm) ||
    product.category.toLowerCase().includes(searchTerm) ||
    product.description.toLowerCase().includes(searchTerm)
  );

  if (matchedProducts.length === 0) {
    results.innerHTML = `
      <div class="search-no-results">
        <i class="fas fa-search"></i>
        <h3>No results found</h3>
        <p>Try a different search term</p>
      </div>
    `;
    return;
  }

  results.innerHTML = matchedProducts.map(product => `
    <div class="search-result-item" onclick="viewProductFromSearch(${product.id})">
      <img src="${product.image}" alt="${product.name}">
      <div class="search-result-info">
        <h4>${product.name}</h4>
        <div class="category">${product.category}</div>
        <div class="price">₹${product.price}</div>
      </div>
    </div>
  `).join('');
}

function viewProductFromSearch(productId) {
  closeSearch();
  showProductModal(productId);
}

// Initialize search input listener
document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      performSearch(e.target.value);
    });
  }

  // Close search on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const overlay = document.getElementById('searchOverlay');
      if (overlay && overlay.classList.contains('active')) {
        closeSearch();
      }
    }
  });
});

// Example product list with descriptions
const products = [
  {
    id: 1,
    name: "Nike Metcon Red Shoes",
    price: 1999,
    image: "images/home-shoe-1.png",
    category: "Men's Training",
    description: "Engineered for high-intensity training, the Nike Metcon Red delivers superior stability and durability. Features a wide, flat heel for weightlifting and a flexible forefoot for sprints and agility drills. The breathable mesh upper keeps your feet cool during the toughest workouts."
  },
  {
    id: 2,
    name: "Nike Metcon Blue Shoes",
    price: 1799,
    image: "images/home-shoe-2.png",
    category: "Men's Training",
    description: "Designed for the modern athlete, the Nike Metcon Blue combines style with performance. The responsive cushioning provides comfort for long training sessions, while the rubber outsole offers exceptional traction on various surfaces."
  },
  {
    id: 3,
    name: "Nike Metcon Yellow Shoes",
    price: 1599,
    image: "images/home-shoe-3.png",
    category: "Men's Lifestyle",
    description: "Make a bold statement with the Nike Metcon Yellow. This eye-catching colorway doesn't compromise on performance. Features include a reinforced toe for rope climbs, a sticky rubber outsole, and Nike's signature Flywire technology for a secure, adaptive fit."
  },
  {
    id: 4,
    name: "Nike Airmax Shoes 1",
    price: 2499,
    image: "images/f-img-1.1.png",
    category: "Women's Lifestyle",
    description: "The Nike Air Max combines iconic style with all-day comfort. Nike Air cushioning provides exceptional impact protection, while the sleek design makes it perfect for both workouts and casual wear. Breathable materials ensure your feet stay fresh all day."
  },
  {
    id: 5,
    name: "Nike Airmax Shoes 2",
    price: 2499,
    image: "images/f-img-2.1.png",
    category: "Women's Training",
    description: "Elevated style meets premium comfort in this Air Max design. The visible Air unit in the heel provides responsive cushioning, while the lightweight construction ensures you can wear these all day without fatigue. Perfect for the gym or the street."
  },
  {
    id: 6,
    name: "Nike Airmax Shoes 3",
    price: 2499,
    image: "images/f-img-3.1.png",
    category: "Women's Lifestyle",
    description: "Experience next-level comfort with the latest Air Max technology. This shoe features a plush interior, durable rubber outsole, and a stylish design that transitions seamlessly from the gym to your everyday activities. The perfect blend of fashion and function."
  }
];



// Select all Add to Cart buttons (updated class)
const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');

addToCartButtons.forEach(button => {
  button.addEventListener('click', function (e) {
    e.preventDefault();
    e.stopPropagation();

    const rawId = this.dataset.id;
    const productId = isNaN(rawId) ? rawId : parseInt(rawId);
    const product = products.find(p => p.id === productId);

    if (product) {
      // Find the product image
      const card = this.closest('.product-card') || this.closest('.featured-product-card') || this.closest('.modal-details');
      let productImg = null;

      if (card) {
        productImg = card.querySelector('img') || document.querySelector(`img[src="${product.image}"]`);
      }

      // Use advanced animation
      addToCartWithAnimation(product, this, productImg, e);
    } else {
      console.error("Product not found for ID:", productId);
    }
  });
});


// Add to Cart function (core logic, without animations or alerts)
function addToCart(product) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  const index = cart.findIndex(item => item.id === product.id);

  if (index !== -1) {
    cart[index].quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
}

// Advanced Add to Cart with Animations
function addToCartWithAnimation(product, buttonElement, productImageElement, event = null) {
  // 1. Button Loading State
  buttonElement.classList.add('loading');
  const originalText = buttonElement.textContent;
  buttonElement.textContent = '';

  // Trigger ripple if event is provided
  if (event) {
    createRipple(event, buttonElement);
  }

  setTimeout(() => {

    // 2. Add to Cart
    addToCart(product);

    // 3. Button Success State
    buttonElement.classList.remove('loading');
    buttonElement.classList.add('success');
    buttonElement.textContent = 'Added';

    // 4. Flying Product Animation
    if (productImageElement) {
      createFlyingProduct(productImageElement);
    }

    // 5. Cart Icon Pulse
    animateCartIcon();

    // 6. Show Mini Cart Toast
    showMiniCartToast(product);

    // 7. Reset Button
    setTimeout(() => {
      buttonElement.classList.remove('success');
      buttonElement.textContent = originalText;
    }, 2000);

  }, 400);
}

// Create Flying Product Clone (with Arc Curve)
function createFlyingProduct(imgElement) {
  const img = imgElement.cloneNode(true);
  const flyingDiv = document.createElement('div');
  flyingDiv.className = 'flying-product';
  flyingDiv.appendChild(img);

  const rect = imgElement.getBoundingClientRect();
  const cartIcon = document.querySelector('.fa-shopping-cart');
  const cartRect = cartIcon.getBoundingClientRect();

  // Starting position
  flyingDiv.style.left = rect.left + 'px';
  flyingDiv.style.top = rect.top + 'px';
  flyingDiv.style.width = rect.width + 'px';
  flyingDiv.style.height = rect.height + 'px';

  document.body.appendChild(flyingDiv);

  // Calculate trajectory for a curve
  const targetX = cartRect.left - rect.left;
  const targetY = cartRect.top - rect.top;

  // Animate to cart using transform for smoother motion and mid-point arc
  requestAnimationFrame(() => {
    flyingDiv.style.transition = 'all 0.8s cubic-bezier(0.42, 0, 0.58, 1)';
    flyingDiv.style.transform = `translate(${targetX}px, ${targetY}px) scale(0.1) rotate(15deg)`;
    flyingDiv.style.opacity = '0';
  });

  setTimeout(() => {
    flyingDiv.remove();
  }, 800);
}

// Add a ripple effect to the button
function createRipple(e, btn) {
  const ripple = document.createElement('span');
  ripple.className = 'ripple';
  btn.appendChild(ripple);

  const rect = btn.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  const x = e.clientX - rect.left - size / 2;
  const y = e.clientY - rect.top - size / 2;

  ripple.style.width = ripple.style.height = `${size}px`;
  ripple.style.left = `${x}px`;
  ripple.style.top = `${y}px`;

  setTimeout(() => {
    ripple.remove();
  }, 600);
}


// Animate Cart Icon
function animateCartIcon() {
  const cartIcon = document.querySelector('.fa-shopping-cart');
  cartIcon.classList.add('cart-pulse');

  const cartCount = document.getElementById('cart-count');
  cartCount.classList.add('count-update');

  setTimeout(() => {
    cartIcon.classList.remove('cart-pulse');
    cartCount.classList.remove('count-update');
  }, 600);
}

// Show Mini Cart Toast
function showMiniCartToast(product) {
  const toast = document.getElementById('miniCartToast');
  document.getElementById('toastProductImg').src = product.image;
  document.getElementById('toastProductName').textContent = product.name;
  document.getElementById('toastProductPrice').textContent = `₹${product.price}`;

  toast.classList.add('show');

  // Auto hide after 4 seconds
  setTimeout(() => {
    toast.classList.remove('show');
  }, 4000);
}

// Close Mini Cart Toast
function closeMiniCart() {
  const toast = document.getElementById('miniCartToast');
  toast.classList.remove('show');
}

// ========================
// Cart Drawer Functions
// ========================

function openCartDrawer() {
  const drawer = document.getElementById('cartDrawer');
  const overlay = document.getElementById('cartOverlay');

  if (drawer && overlay) {
    drawer.classList.add('open');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    renderCartDrawer();
  }
}

function closeCartDrawer() {
  const drawer = document.getElementById('cartDrawer');
  const overlay = document.getElementById('cartOverlay');

  if (drawer && overlay) {
    drawer.classList.remove('open');
    overlay.classList.remove('active');
    document.body.style.overflow = 'auto';
  }
}

function renderCartDrawer() {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  const body = document.getElementById('cartDrawerBody');
  const footer = document.getElementById('cartDrawerFooter');
  const emptyState = document.getElementById('cartEmptyState');
  const itemCountSpan = document.getElementById('drawerItemCount');

  if (!body) return;

  // Clear existing items (except empty state)
  const existingCards = body.querySelectorAll('.cart-item-card');
  existingCards.forEach(card => card.remove());

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  if (cart.length === 0) {
    emptyState.classList.add('show');
    footer.style.display = 'none';
    itemCountSpan.textContent = '(0)';
    return;
  }

  emptyState.classList.remove('show');
  footer.style.display = 'block';
  itemCountSpan.textContent = `(${totalItems})`;

  let subtotal = 0;

  cart.forEach((item, index) => {
    subtotal += item.price * item.quantity;

    const card = document.createElement('div');
    card.className = 'cart-item-card';
    card.dataset.index = index;
    card.innerHTML = `
      <div class="item-image">
        <img src="${item.image}" alt="${item.name}">
      </div>
      <div class="item-details">
        <div>
          <div class="item-name">${item.name}</div>
          <div class="item-variant">${item.category || 'Footwear'}</div>
        </div>
        <div class="item-controls">
          <button class="qty-btn" onclick="updateDrawerQty(${index}, -1)" aria-label="Decrease quantity">−</button>
          <span class="qty-value">${item.quantity}</span>
          <button class="qty-btn" onclick="updateDrawerQty(${index}, 1)" aria-label="Increase quantity">+</button>
          <span class="item-price">₹${item.price * item.quantity}</span>
        </div>
      </div>
      <button class="remove-btn" onclick="removeDrawerItem(${index})" aria-label="Remove item">
        <i class="fas fa-trash-alt"></i>
      </button>
    `;

    body.insertBefore(card, emptyState);
  });

  // Update totals
  document.getElementById('drawerSubtotal').textContent = `₹${subtotal}`;
  document.getElementById('drawerTotal').textContent = `₹${subtotal}`;
}

function updateDrawerQty(index, change) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];

  if (cart[index]) {
    cart[index].quantity += change;

    if (cart[index].quantity <= 0) {
      removeDrawerItem(index);
      return;
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    renderCartDrawer();
  }
}

function removeDrawerItem(index) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];

  // Animate removal
  const card = document.querySelector(`.cart-item-card[data-index="${index}"]`);
  if (card) {
    card.classList.add('removing');

    setTimeout(() => {
      cart.splice(index, 1);
      localStorage.setItem('cart', JSON.stringify(cart));
      updateCartCount();
      renderCartDrawer();
    }, 300);
  } else {
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    renderCartDrawer();
  }
}

// Checkout button handler
document.addEventListener('DOMContentLoaded', () => {
  const checkoutBtn = document.getElementById('checkoutBtn');
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', function () {
      this.classList.add('loading');

      // Simulate checkout process
      setTimeout(() => {
        this.classList.remove('loading');
        window.location.href = 'cart.html';
      }, 1000);
    });
  }

  // Make cart icon open drawer instead of navigating
  const cartIcons = document.querySelectorAll('.fa-shopping-cart');
  cartIcons.forEach(icon => {
    icon.addEventListener('click', (e) => {
      e.preventDefault();
      openCartDrawer();
    });
  });

  // Close drawer on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCartDrawer();
    }
  });
});


function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  // Sum quantities of all items
  const count = cart.reduce((total, item) => total + item.quantity, 0);
  const cartCountElement = document.getElementById('cart-count');
  if (cartCountElement) {
    cartCountElement.textContent = count;
  }
}

// Call this on page load and after adding an item
updateCartCount();

// Product Detail Modal Functionality
function showProductModal(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const modal = document.getElementById('productModal');

  // Populate modal content
  document.getElementById('modalImage').src = product.image;
  document.getElementById('modalTitle').textContent = product.name;
  document.getElementById('modalCategory').textContent = product.category || 'Footwear';
  document.getElementById('modalCurrentPrice').textContent = `₹${product.price}`;
  document.getElementById('modalOriginalPrice').style.display = 'none';
  document.getElementById('modalDescription').textContent = product.description || 'Experience premium quality and unmatched comfort with this exceptional footwear. Designed for performance and style, perfect for any occasion.';

  // Set add to cart button data
  const modalAddBtn = document.getElementById('modalAddToCart');
  modalAddBtn.dataset.id = productId;

  // Show modal
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeProductModal() {
  const modal = document.getElementById('productModal');
  modal.classList.remove('active');
  document.body.style.overflow = 'auto';
}

// Close modal on background click
document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('productModal');
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeProductModal();
      }
    });
  }

  // Add click handlers to product cards
  document.querySelectorAll('.product-card').forEach(card => {
    const img = card.querySelector('.img-wrapper');
    const title = card.querySelector('h4');

    if (img) {
      img.style.cursor = 'pointer';
      img.addEventListener('click', (e) => {
        if (!e.target.classList.contains('wishlist-icon')) {
          const btn = card.querySelector('.add-to-cart-btn');
          if (btn && btn.dataset.id) {
            showProductModal(isNaN(btn.dataset.id) ? btn.dataset.id : parseInt(btn.dataset.id));
          }
        }
      });
    }

    if (title) {
      title.style.cursor = 'pointer';
      title.addEventListener('click', () => {
        const btn = card.querySelector('.add-to-cart-btn');
        if (btn && btn.dataset.id) {
          showProductModal(isNaN(btn.dataset.id) ? btn.dataset.id : parseInt(btn.dataset.id));
        }
      });
    }
  });

  // Modal add to cart button
  const modalAddBtn = document.getElementById('modalAddToCart');
  if (modalAddBtn) {
    modalAddBtn.addEventListener('click', function (e) {
      e.preventDefault();
      const rawId = this.dataset.id;
      const productId = isNaN(rawId) ? rawId : parseInt(rawId);
      const product = products.find(p => p.id === productId);
      if (product) {
        const modalImg = document.getElementById('modalImage');
        addToCartWithAnimation(product, this, modalImg, e);

        // Close modal after short delay
        setTimeout(() => {
          closeProductModal();
        }, 1500);
      }
    });
  }
});
