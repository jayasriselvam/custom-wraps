# Custom.wraps_ 🎁

A responsive gift shop website for **Custom.wraps_**, built with HTML, CSS, JavaScript and Bootstrap. Customers can browse products by category and place an order directly on **WhatsApp** or **Instagram**.

> *Wrapped with love.*

## Features

- **4 product divisions**
  - Bouquets (18 products)
  - Photo Frames (7 products)
  - Hampers (10 products)
  - Return Gifts (10 products)
- Product cards with image, name and price
- **Order on WhatsApp**: opens a chat with the product name and price already filled in
- **Order on Instagram**: copies the order details and opens the Instagram DM
- Floating WhatsApp button on every screen
- Sticky navigation bar with smooth scrolling to each division
- Fully responsive layout (mobile, tablet and desktop)
- Placeholder shown automatically when a product image is missing

## Tech Stack

- HTML5
- CSS3
- JavaScript (ES6)
- Bootstrap 5 and Bootstrap Icons (via CDN)

## Project Structure

```
custom-wraps/
├── index.html
├── style.css
├── script.js
├── README.md
└── images/
    ├── logo.jpeg
    ├── bouquet-1.jpeg ... bouquet-18.jpeg
    ├── frame-1.jpeg ... frame-7.jpeg
    ├── hamper-1.jpeg ... hamper-10.jpeg
    └── returngift-1.jpeg ... returngift-10.jpeg
```

## How to Run

1. Download or clone this project.
2. Make sure the `images` folder is inside the `custom-wraps` folder, next to `index.html`.
3. Open `index.html` in a browser.

An internet connection is needed to load Bootstrap from the CDN.

## How to Customize

All shop details and products are in `script.js`.

**Shop details**

```js
const SHOP = {
  name: "Custom.wraps_",
  whatsapp: "9163839 85128",   // country code (91) + number, without '+'
  instagram: "custom.wraps_"  // Instagram username, without '@'
};
```

**Products**: change the `name`, `price` and `img` of each product in the `PRODUCTS` list.

```js
{ name: "Bouquet 1", price: 499, img: "images/bouquet-1.jpeg" }
```

If `price` is `0`, the card shows "Price on request".

**Images**: save product photos in the `images` folder using the exact file names above. File names must be in lowercase and end with `.jpeg`.

**Colors**: the theme colors are at the top of `style.css`.

```css
:root {
  --brand: #650f1e;       /* maroon */
  --brand-soft: #f3e3e5;  /* light maroon tint */
  --bg: #faf5f4;          /* background */
}
```

## Deploy on GitHub Pages

1. Upload the project files to a GitHub repository.
2. Go to **Settings > Pages**.
3. Under **Source**, choose the `main` branch and the `/ (root)` folder, then save.
4. Your site will be live at `https://<your-username>.github.io/<repository-name>/`.

## Author

**Jayasri Selvam**
GitHub: [jayasriselvam](https://github.com/jayasriselvam)