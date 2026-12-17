// Add or edit products here. Use an image URL, a listed category, and a price in INR.
const products = [
  {
    id: "photo-print-set",
    name: "Your Moments, Printed",
    category: "Photo Prints",
    description: "Turn the little moments into keepsakes with a set of rich, beautifully finished photo prints.",
    price: 299,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=82",
    label: "Bestseller",
  },
  {
    id: "polaroid-memories",
    name: "Polaroid Memory Set",
    category: "Photo Prints",
    description: "A playful set of instant-style prints, ready to pin up, pass around or tuck into a note.",
    price: 349,
    image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=900&q=82",
  },
  {
    id: "little-moments-magnets",
    name: "Little Moments Magnets",
    category: "Fridge Magnets",
    description: "Keep favourite faces and happy memories close with custom photo fridge magnets.",
    price: 199,
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=900&q=82",
    label: "Made for you",
  },
  {
    id: "photo-magnet-set",
    name: "Photo Magnet Set",
    category: "Fridge Magnets",
    description: "A set of keepsake magnets made from your photos. A small, everyday reminder of your people.",
    price: 299,
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=82",
  },
  {
    id: "sweet-note-wrapper",
    name: "A Sweet Little Surprise",
    category: "Chocolate Wrappers",
    description: "Dress up their favourite chocolate with a custom wrapper for birthdays, celebrations and just-because days.",
    price: 149,
    image: "https://images.unsplash.com/photo-1548907040-4d42f3f4b4d7?auto=format&fit=crop&w=900&q=82",
    label: "Gift favourite",
  },
  {
    id: "celebration-wrapper",
    name: "Celebration Wrapper",
    category: "Chocolate Wrappers",
    description: "Add a name, a message or a photo to make a sweet treat feel extra special.",
    price: 179,
    image: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=900&q=82",
  },
  {
    id: "everyday-custom-tee",
    name: "The Everyday Custom Tee",
    category: "T-Shirt Printing",
    description: "Your favourite idea, printed on a comfortable tee. Tell us your design and we'll make it yours.",
    price: 599,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=82",
    label: "Make it yours",
  },
  {
    id: "graphic-tee",
    name: "Wear Your Story",
    category: "T-Shirt Printing",
    description: "Bring a quote, a sketch or a one-of-a-kind graphic to life on a tee made for your everyday.",
    price: 699,
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=900&q=82",
  },
  {
    id: "weekend-shirt",
    name: "The Weekend Shirt",
    category: "Men's Wear",
    description: "An easy-to-wear men's shirt with a relaxed feel, picked for everyday plans and unhurried weekends.",
    price: 999,
    image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=900&q=82",
    label: "Everyday favourite",
  },
  {
    id: "classic-layer",
    name: "The Classic Layer",
    category: "Men's Wear",
    description: "A versatile wardrobe layer with clean lines and an easy fit. Message us to check sizes and colours.",
    price: 1299,
    image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=900&q=82",
  },
  {
    id: "made-for-you-keepsake",
    name: "A Keepsake, Just Because",
    category: "Personalized Gifts",
    description: "A thoughtful personalized gift, made with your message and the little details that make it theirs.",
    price: 499,
    image: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=900&q=82",
    label: "Thoughtful gift",
  },
  {
    id: "photo-gift-box",
    name: "A Box of Happy",
    category: "Personalized Gifts",
    description: "Make their day with a gift that feels personal. Share your idea and we'll help create something lovely.",
    price: 799,
    image: "https://images.unsplash.com/photo-1513883049090-d0b7439799bf?auto=format&fit=crop&w=900&q=82",
  },
];

const categories = [
  "All",
  "Photo Prints",
  "Fridge Magnets",
  "Chocolate Wrappers",
  "T-Shirt Printing",
  "Men's Wear",
  "Personalized Gifts",
];
const whatsappNumber = "917672080881";
const grid = document.querySelector("#product-grid");
const searchInput = document.querySelector("#product-search");
const filters = document.querySelector("#category-filters");
const resultsCount = document.querySelector("#results-count");
const emptyState = document.querySelector("#empty-state");
const dialog = document.querySelector("#product-dialog");
const dialogImage = document.querySelector("#dialog-image");
const dialogCategory = document.querySelector("#dialog-category");
const dialogTitle = document.querySelector("#dialog-title");
const dialogDescription = document.querySelector("#dialog-description");
const dialogPrice = document.querySelector("#dialog-price");
const dialogEnquire = document.querySelector("#dialog-enquire");
let activeCategory = "All";
let lastFocusedElement = null;

const escapeHTML = (value) =>
  String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);

const formatPrice = (price) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);

const enquiryURL = (product) => {
  const message = `Hi B3F, I'm interested in ${product.name} (${formatPrice(product.price)}).`;
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
};

function renderFilters() {
  filters.innerHTML = categories.map((category) => `
    <button
      class="filter-chip${category === activeCategory ? " active" : ""}"
      type="button"
      data-category="${escapeHTML(category)}"
      aria-pressed="${category === activeCategory}"
    >${escapeHTML(category)}</button>
  `).join("");
}

function renderProducts() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  const visibleProducts = products.filter((product) => {
    const matchesCategory = activeCategory === "All" || product.category === activeCategory;
    const searchableText = `${product.name} ${product.category} ${product.description}`.toLocaleLowerCase();
    return matchesCategory && searchableText.includes(query);
  });

  resultsCount.textContent = `${visibleProducts.length} ${visibleProducts.length === 1 ? "piece" : "pieces"} to make yours`;
  emptyState.hidden = visibleProducts.length !== 0;
  grid.hidden = visibleProducts.length === 0;
  grid.innerHTML = visibleProducts.map((product) => `
    <article class="product-card" data-product="${escapeHTML(product.id)}">
      <button class="product-open" type="button" aria-label="View details for ${escapeHTML(product.name)}" data-product="${escapeHTML(product.id)}">
        <div class="product-image-wrap">
        <img class="product-image" src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}" loading="lazy" />
        ${product.label ? `<span class="product-label">${escapeHTML(product.label)}</span>` : ""}
          <span class="quick-view" aria-hidden="true">↗</span>
        </div>
      </button>
      <div class="product-info">
        <p class="product-category">${escapeHTML(product.category)}</p>
        <div class="product-title-row">
          <h3 class="product-name"><button class="product-title-button" type="button" data-product="${escapeHTML(product.id)}">${escapeHTML(product.name)}</button></h3>
          <p class="product-price">${formatPrice(product.price)}</p>
        </div>
        <p class="product-description">${escapeHTML(product.description)}</p>
        <a class="product-enquire" href="${enquiryURL(product)}" target="_blank" rel="noopener noreferrer">
          Enquire on WhatsApp <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  `).join("");
}

function openProduct(product) {
  lastFocusedElement = document.activeElement;
  dialogImage.src = product.image;
  dialogImage.alt = product.name;
  dialogCategory.textContent = product.category;
  dialogTitle.textContent = product.name;
  dialogDescription.textContent = product.description;
  dialogPrice.textContent = formatPrice(product.price);
  dialogEnquire.href = enquiryURL(product);
  dialog.showModal();
  document.body.classList.add("dialog-open");
  dialog.querySelector(".dialog-close").focus();
}

function closeProduct() {
  if (dialog.open) dialog.close();
}

renderFilters();
renderProducts();
document.querySelector("#year").textContent = new Date().getFullYear();

filters.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  renderFilters();
  renderProducts();
});

searchInput.addEventListener("input", renderProducts);
grid.addEventListener("click", (event) => {
  if (event.target.closest("a")) return;
  const card = event.target.closest(".product-card");
  const product = products.find((item) => item.id === card?.dataset.product);
  if (product) openProduct(product);
});

document.querySelector(".dialog-close").addEventListener("click", closeProduct);
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) closeProduct();
});
dialog.addEventListener("close", () => {
  document.body.classList.remove("dialog-open");
  lastFocusedElement?.focus();
});
document.querySelector("#clear-filters").addEventListener("click", () => {
  activeCategory = "All";
  searchInput.value = "";
  renderFilters();
  renderProducts();
  searchInput.focus();
});

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
mainNav.addEventListener("click", (event) => {
  const category = event.target.closest("[data-nav-category]")?.dataset.navCategory;
  if (category) {
    activeCategory = category;
    renderFilters();
    renderProducts();
  }
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
});

document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    searchInput.focus();
  }
});
