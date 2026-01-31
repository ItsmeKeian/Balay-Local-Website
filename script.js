(() => {


  document.addEventListener("DOMContentLoaded", function () {
  const navLinks = document.querySelectorAll("nav a");
  const sections = document.querySelectorAll("section");

  // Scroll to correct section on nav link click
  navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      const targetId = link.getAttribute("href").slice(1);
      const targetSection = document.getElementById(targetId);
      
      if (targetSection) {
        e.preventDefault(); // prevent default jump
        targetSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // Optional: Highlight nav link based on scroll position
  window.addEventListener("scroll", () => {
    let currentId = "";

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      if (window.scrollY >= sectionTop) {
        currentId = section.getAttribute("id");
      }
    });

    navLinks.forEach(link => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${currentId}`) {
        link.classList.add("active");
      }
    });
  });

  // Handle "Shop Now" button scroll
  const shopNowBtn = document.getElementById("shop-now-btn");
  if (shopNowBtn) {
    shopNowBtn.addEventListener("click", () => {
      const productsSection = document.getElementById("products");
      if (productsSection) {
        productsSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  }
});
  // Data for featured products (slideshow)
  const featuredProducts = [
    {
      id: 1,
      name: "Barong",
      description: "Traditional Filipino formal wear made from piña or jusi fabric.",
      price: 1100,
      category: "Food",
      image: "images/barong.png",
      featured: true
    },
    {
      id: 2,
      name: "Handwoven Abaca Basket",
      description: "Handcrafted basket made from natural abaca fibers.",
      price: 850,
      category: "Handicrafts",
      image: "images/abaca.jpg",
      featured: true
    },
    {
      id: 3,
      name: "Bamboo Products",
      description: "Eco-friendly crafts like straws, utensils, instruments, and furniture.",
      price: 700,
      category: "Handicrafts",
      image: "images/bamboo.jpg",
      featured: true
    },
    {
      id: 4,
      name: "Coconut Shell Crafts",
      description: "Bowls, lamps, and jewelry made from polished coconut shells.",
      price: 510,
      category: "Handicrafts",
      image: "images/coconut.jpg",
      featured: true
    },
      {
      id: 5,
      name: "Organic Honey Jar",
      description: "Pure organic honey harvested from local farms.",
      price: 350,
      category: "Food",
      image: "images/honey.jpg",
      featured: true
    },
   
  ];

  // Products list (including featured and non-featured)
  const products = featuredProducts.concat([
    {
      id: 6,
      name: "Hand-painted Pottery Mug",
      description: "Unique locally handmade pottery mug.",
      price: 380,
      category: "Handicrafts",
      image: "images/mug.jpg"
    },
     {
      id: 5,
      name: "Calamansi Juice",
      description: "Concentrates and juices made from local calamansi, a citrus fruit.",
      price: 120,
      category: "Food",
      image: "images/calamansi.jpg"
      
    },
 
    {
      id: 8,
      name: "Kape Barako Blend",
      description: "Rich and aromatic locally grown coffee beans..",
      price: 350,
      category: "Wearables",
      image: "images/barako.jpg"
      
    },
   
    {
      id: 9,
      name: "Lambanog",
      description: "Locally distilled coconut wine, often made in Batangas and Quezon.",
      price: 420,
      category: "Food",
      image: "images/lambanog.jpg"
    },
    {
      id: 10,
      name: "Banig Mats ",
      description: "Handwoven sleeping or decorative mats made from pandan or tikog leaves.",
      price: 300,
      category: "Handicrafts",
      image: "images/banig.jpg"
    },
   {
      id: 11,
      name: "Dried Mangoes Pack",
      description: "Sweet and tangy dried mangoes, a local favorite snack.",
      price: 150,
      category: "Food",
      image: "images/mango.jpg"
    },
    {
      id: 12,
      name: "Antique Wood Carvings",
      description: "Intricately carved furniture and décor from Ifugao and Paete, Laguna.",
      price: 380,
      category: "Handicrafts",
      image: "images/antiq.jpg"
    },
    {
      id: 13,
      name: "Taho",
      description: "A sweet, soft tofu snack with arnibal (syrup) and sago (pearls).",
      price: 90,
      category: "Food",
      image: "images/taho.jpg"
    },
    {
      id: 14,
      name: "Chicharon",
      description: "Crunchy deep-fried pork rinds, a favorite local snack.",
      price: 130,
      category: "Food",
      image: "images/chicharon.jpg"
    },
    {
      id: 15,
      name: "Pastillas de Leche",
      description: " Soft milk-based sweets traditionally wrapped in colorful paper.",
      price: 100,
      category: "Food",
      image: "images/pastillas.jpg"
    },
    {
      id: 16,
      name: "Pinakurat Vinegar",
      description: "A spicy vinegar mix from Mindanao, perfect for Filipino dishes.",
      price: 250,
      category: "Food",
      image: "images/pinakurat.jpg"
    }
  ]);

  const categories = ["All", "Food", "Handicrafts", "Wearables"];

  // Elements
  const navLinks = document.querySelectorAll('.nav-link');
  const pages = document.querySelectorAll('.page');
  const slideshowContainer = document.querySelector('.slideshow');
  const shopNowBtn = document.getElementById('shop-now-btn');
  const categoriesContainer = document.querySelector('.categories');
  const productGrid = document.querySelector('.product-grid');
  const cartCountElem = document.getElementById('cart-count');
  const cartItemsTbody = document.getElementById('cart-items');
  const cartTotalElem = document.getElementById('cart-total');
  const checkoutBtn = document.getElementById('checkout-btn');

  let cart = [];

  // Navigation function
  function navigateTo(pageId) {
    pages.forEach(page => {
      page.classList.toggle('active', page.id === pageId);
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.dataset.target === pageId);
    });
    if (pageId === 'products') {
      displayProducts('All');
    } else if (pageId === 'cart') {
      renderCart();
    }
  }

  navLinks.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      navigateTo(link.dataset.target);
    });
  });

  shopNowBtn.addEventListener('click', () => {
    navigateTo('products');
  });

  // Slideshow setup
  function createSlide(product) {
    const slide = document.createElement('article');
    slide.className = 'slide';
    slide.setAttribute('role', 'group');
    slide.setAttribute('aria-label', `${product.name} featured product`);
    slide.innerHTML = `
      <img src="${product.image}" alt="${product.name}" />
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <p><strong>₱${product.price.toFixed(2)}</strong></p>
    `;
    return slide;
  }

  function initSlideshow() {
    slideshowContainer.innerHTML = '';
    const featured = featuredProducts.filter(p => p.featured === true).slice(0, 5);
    featured.forEach(p => {
      slideshowContainer.appendChild(createSlide(p));
    });
    let currentIndex = 0;
    const slides = slideshowContainer.querySelectorAll('.slide');
    if(slides.length === 0) return;
    slides[0].classList.add('active');

    setInterval(() => {
      slides[currentIndex].classList.remove('active');
      currentIndex = (currentIndex + 1) % slides.length;
      slides[currentIndex].classList.add('active');
    }, 4500);
  }

  // Products page
  function createCategoryButton(cat) {
    const btn = document.createElement('button');
    btn.textContent = cat;
    btn.setAttribute('role','tab');
    btn.setAttribute('tabindex', cat === "All" ? '0' : '-1');
    btn.classList.toggle('active', cat === 'All');
    btn.addEventListener('click', () => {
      document.querySelectorAll('.categories button').forEach(b => {
        b.classList.remove('active');
        b.setAttribute('tabindex', '-1');
      });
      btn.classList.add('active');
      btn.setAttribute('tabindex', '0');
      displayProducts(cat);
    });
    return btn;
  }

  function createProductCard(product) {
    const card = document.createElement('article');
    card.className = 'product-card';
    card.setAttribute('tabindex','0');
    card.innerHTML = `
  <img src="${product.image}" alt="${product.name}" />
  <h3 class="product-title">${product.name}</h3>
  <p class="description">${product.description}</p>
  <p class="price">₱${product.price.toFixed(2)}</p>
  <button class="add-cart">Add to Cart</button>
`;
    card.querySelector('button.add-cart').addEventListener('click', () => {
      addToCart(product.id);
    });
    return card;
  }

  function displayProducts(category) {
    productGrid.innerHTML = '';
    let filtered;
    if (category === 'All') {
      filtered = products;
    } else {
      filtered = products.filter(p => p.category === category);
    }
    if(filtered.length === 0) {
      productGrid.innerHTML = '<p>No products found for this category.</p>';
      return;
    }
    filtered.forEach(p => {
      productGrid.appendChild(createProductCard(p));
    });
  }

  // Initialize categories buttons
  function initCategories() {
    categoriesContainer.innerHTML = '';
    categories.forEach(cat => {
      categoriesContainer.appendChild(createCategoryButton(cat));
    });
  }

  // Cart functionality
  function addToCart(id) {
    const product = products.find(p => p.id === id);
    if(!product) return;
    const existing = cart.find(item => item.product.id === id);
    if(existing) {
      existing.quantity++;
    } else {
      cart.push({product, quantity: 1});
    }
    updateCartCount();
    alert(`Added "${product.name}" to your cart.`);
  }

  function updateCartCount() {
    const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountElem.textContent = totalQty;
    checkoutBtn.disabled = totalQty === 0;
  }

  function renderCart() {
    cartItemsTbody.innerHTML = '';
    if(cart.length === 0) {
      cartItemsTbody.innerHTML = '<tr><td colspan="6" style="text-align:center; padding:1rem;">Your cart is empty.</td></tr>';
      cartTotalElem.textContent = '₱0.00';
      checkoutBtn.disabled = true;
      return;
    }
    cart.forEach(({product, quantity}) => {
      const subtotal = product.price * quantity;
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><img src="${product.image}" alt="${product.name}" /></td>
        <td>${product.name}</td>
        <td>₱${product.price.toFixed(2)}</td>
        <td><input type="number" min="1" class="qty-input" value="${quantity}" aria-label="Quantity for ${product.name}" /></td>
        <td>₱${subtotal.toFixed(2)}</td>
        <td><button aria-label="Remove ${product.name} from cart" class="remove-btn" title="Remove">&times;</button></td>
      `;
      const qtyInput = tr.querySelector('.qty-input');
      qtyInput.addEventListener('change', () => {
        let val = parseInt(qtyInput.value);
        if(isNaN(val) || val < 1) {
          qtyInput.value = 1;
          val = 1;
        }
        updateQuantity(product.id, val);
      });
      const removeBtn = tr.querySelector('.remove-btn');
      removeBtn.addEventListener('click', () => {
        removeFromCart(product.id);
      });
      cartItemsTbody.appendChild(tr);
    });
    updateCartTotal();
  }
  function updateQuantity(id, qty) {
    const item = cart.find(i => i.product.id === id);
    if(item) {
      item.quantity = qty;
      renderCart();
      updateCartCount();
    }
  }
  function removeFromCart(id) {
    cart = cart.filter(i => i.product.id !== id);
    renderCart();
    updateCartCount();
  }
  function updateCartTotal() {
    const total = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    cartTotalElem.textContent = '₱' + total.toFixed(2);
  }

  // Handle contact form submission
  const contactForm = document.querySelector('form.contact-form');
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    const name = contactForm['contact-name'].value.trim();
    const email = contactForm['contact-email'].value.trim();
    const message = contactForm['contact-message'].value.trim();
    if(name && email && message) {
      alert(`Thank you, ${name}! Your message has been sent.`);
      contactForm.reset();
    } else {
      alert('Please fill in all fields.');
    }
  });

  // Handle checkout
  checkoutBtn.addEventListener('click', () => {
    if(cart.length === 0) return;
    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
    let paymentText = paymentMethod === 'cod' ? 'Cash on Delivery' : 'GCash';
    alert(`Thank you for your purchase! Payment method: ${paymentText}. Your order will be processed shortly.`);
    cart = [];
    updateCartCount();
    navigateTo('home');
  });

  // On load initialize
  function init() {
    initSlideshow();
    initCategories();
    displayProducts('All');
    updateCartCount();
  }

  init();

})();