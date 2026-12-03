/* =====================================================
   1. SHOP DETAILS  –  inga ungal details maathunga
   ===================================================== */
const SHOP = {
  name: "Custom.wraps_",
  whatsapp: "916383985128",      // Country code (91) + number, '+' illama
  instagram: "custom.wraps_"     // Instagram username, '@' illama
};


/* =====================================================
   2. PRODUCTS  –  name, price, img maathunga
      img: "images/xxx.jpeg" (images folder-la photo podunga)
      price: 0 na "Price on request" nu kaatum
   ===================================================== */
const PRODUCTS = {
  bouquets: [
    { name: "Bouquet 1",  price: 850, img: "images/bouquet-1.jpeg" },
    { name: "Bouquet 2",  price: 499, img: "images/bouquet-2.jpeg" },
    { name: "Bouquet 3",  price: 850, img: "images/bouquet-3.jpeg" },
    { name: "Bouquet 4",  price: 899, img: "images/bouquet-4.jpeg" },
    { name: "Bouquet 5",  price: 199, img: "images/bouquet-5.jpeg" },
    { name: "Bouquet 6",  price: 199, img: "images/bouquet-6.jpeg" },
    { name: "Bouquet 7",  price: 600, img: "images/bouquet-7.jpeg" },
    { name: "Bouquet 8",  price: 350, img: "images/bouquet-8.jpeg" },
    { name: "Bouquet 9",  price: 499, img: "images/bouquet-9.jpeg" },
    { name: "Bouquet 10", price: 399, img: "images/bouquet-10.jpeg" },
    { name: "Bouquet 15", price: 150, img: "images/bouquet-15.jpeg" },
    { name: "Bouquet 16", price: 299, img: "images/bouquet-16.jpeg" },
    { name: "Bouquet 17", price: 599, img: "images/bouquet-17.jpeg" },
    { name: "Bouquet 18", price: 250, img: "images/bouquet-18.jpeg" }
  ],
  frames: [
    { name: "Photo Frame 1", price: 499, img: "images/frame-1.jpeg" },
    { name: "Photo Frame 2", price: 899, img: "images/frame-2.jpeg" },
    { name: "Photo Frame 3", price: 199, img: "images/frame-3.jpeg" },
    { name: "Photo Frame 4", price: 250, img: "images/frame-4.jpeg" },
    { name: "Photo Frame 5", price: 450, img: "images/frame-5.jpeg" },
    { name: "Photo Frame 6", price: 450, img: "images/frame-6.jpeg" },
    { name: "Photo Frame 7", price: 250, img: "images/frame-7.jpeg" }
  ],
  hampers: [
    { name: "Hamper 1",  price: 899, img: "images/hamper-1.jpeg" },
    { name: "Hamper 2",  price: 1800, img: "images/hamper-2.jpeg" },
    { name: "Hamper 3",  price: 999, img: "images/hamper-3.jpeg" },
    { name: "Hamper 4",  price: 1999, img: "images/hamper-4.jpeg" },
    { name: "Hamper 5",  price: 1450, img: "images/hamper-5.jpeg" },
    { name: "Hamper 6",  price: 899, img: "images/hamper-6.jpeg" },
    { name: "Hamper 7",  price: 299, img: "images/hamper-7.jpeg" },
    { name: "Hamper 8",  price: 1200, img: "images/hamper-8.jpeg" },
    { name: "Hamper 9",  price: 550, img: "images/hamper-9.jpeg" },
    { name: "Hamper 10", price: 599, img: "images/hamper-10.jpeg" }
  ],
  returngifts: [
    { name: "Return Gift 1",  price: 499, img: "images/returngift-1.jpeg" },
    { name: "Return Gift 2",  price: 70, img: "images/returngift-2.jpeg" },
    { name: "Return Gift 3",  price: 35, img: "images/returngift-3.jpeg" },
    { name: "Return Gift 4",  price: 35, img: "images/returngift-4.jpeg" },
    { name: "Return Gift 5",  price: 30, img: "images/returngift-5.jpeg" },
    { name: "Return Gift 6",  price: 150, img: "images/returngift-6.jpeg" },
    { name: "Return Gift 7",  price: 199, img: "images/returngift-7.jpeg" },
    { name: "Return Gift 8",  price: 250, img: "images/returngift-8.jpeg" },
    { name: "Return Gift 9",  price: 199, img: "images/returngift-9.jpeg" },
    { name: "Return Gift 10", price: 250, img: "images/returngift-10.jpeg" }
  ]
};

/* =====================================================
   3. CODE  –  idhu-la maatha thevai illa
   ===================================================== */
const CATEGORY_NAMES = {
  bouquets: "Bouquet",
  frames: "Photo Frame",
  hampers: "Hamper",
  returngifts: "Return Gift"
};

// Image illana kaattura pink placeholder
const PLACEHOLDER = "data:image/svg+xml;utf8," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400">' +
  '<rect width="100%" height="100%" fill="#fce4ec"/>' +
  '<text x="50%" y="50%" fill="#c2185b" font-size="22" font-family="Arial" ' +
  'text-anchor="middle" dominant-baseline="middle">Add Image</text></svg>'
);

const waLink = (text) => `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(text)}`;
const igLink = `https://ig.me/m/${SHOP.instagram}`;
const priceText = (p) => (p > 0 ? `₹${p.toLocaleString("en-IN")}` : "Price on request");
const orderText = (item, category) =>
  `Hi ${SHOP.name}, I would like to order:\n${item.name} (${category})\nPrice: ${priceText(item.price)}`;

function makeCard(item, category) {
  const col = document.createElement("div");
  col.className = "col";
  col.innerHTML = `
    <div class="card product-card">
      <img src="${item.img}" alt="${item.name}" loading="lazy">
      <div class="card-body d-flex flex-column">
        <h6 class="card-title mb-1">${item.name}</h6>
        <div class="price mb-3">${priceText(item.price)}</div>
        <div class="mt-auto d-grid gap-2">
          <a class="btn btn-whatsapp btn-sm" target="_blank" rel="noopener" href="${waLink(orderText(item, category))}">
            <i class="bi bi-whatsapp"></i> WhatsApp
          </a>
          <a class="btn btn-insta btn-sm" target="_blank" rel="noopener" href="${igLink}">
            <i class="bi bi-instagram"></i> Instagram
          </a>
        </div>
      </div>
    </div>`;

  // Image load aagalana placeholder kaattum
  col.querySelector("img").addEventListener("error", (e) => {
    e.target.src = PLACEHOLDER;
  }, { once: true });

  // Instagram link-la message pre-fill panna mudiyaadhu,
  // so order details copy aagum, apram Instagram chat open aagum
  col.querySelector(".btn-insta").addEventListener("click", () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(orderText(item, category)).then(
        () => alert("Order details copy aayiduchu! Instagram chat-la paste panni send pannunga."),
        () => {}
      );
    }
  });

  return col;
}

// Ovvoru division-kum cards create panrom
Object.keys(PRODUCTS).forEach((key) => {
  const grid = document.getElementById("grid-" + key);
  PRODUCTS[key].forEach((item) => grid.appendChild(makeCard(item, CATEGORY_NAMES[key])));
});

// Header / footer links
const generalMsg = `Hi ${SHOP.name}, I would like to place an order.`;
["heroWa", "footWa", "floatWa"].forEach((id) => {
  document.getElementById(id).href = waLink(generalMsg);
});
["heroIg", "footIg"].forEach((id) => {
  document.getElementById(id).href = igLink;
});
document.getElementById("year").textContent = new Date().getFullYear();
