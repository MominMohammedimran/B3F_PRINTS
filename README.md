# B3F Prints & Mens Wear

A responsive static product showcase for B3F Prints and Mens Wear. The site uses plain HTML, CSS and JavaScript with no build step or runtime dependencies.

## Customize products

Edit the `products` array near the top of `script.js`. Each product has an `id`, `name`, `category`, `description`, `price` in INR and an `image` URL. The optional `label` adds a small badge to the product card.

Available categories: Photo Prints, Fridge Magnets, Chocolate Wrappers, T-Shirt Printing, Men's Wear and Personalized Gifts.

## Run locally

Open `index.html` in a browser, or serve this folder with any static web server:

```sh
python3 -m http.server 8080
```

## Deploy

- **Cloudflare Pages:** Connect this repository, leave the build command empty, and use `.` as the build output directory.
- **GitHub Pages:** In repository settings, enable Pages from the `main` branch and select the repository root.

Product and hero photography is loaded from Unsplash; typography uses Google Fonts.
