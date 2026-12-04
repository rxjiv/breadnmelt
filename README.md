# Bread & Melt website

Open `index.html` in a browser, or open this folder in VS Code and use Live Server (recommended). No build or package installation is required. Keep the folder structure intact.

- `index.html`: page structure, featured menu and full menu.
- `styles.css`: colors, typography, responsive layout and preview styles. The existing cascade is preserved, including older overrides.
- `script.js`: sandwich options, sample prices, live SVG preview, selection rules and demo cart.
- `assets/`: food and ingredient images used by the page.

The menu/prices are illustrative; the demo cart does not send real orders to Toast.


## Menu imagery
The six featured sandwich images and ingredient thumbnails are AI-generated illustrations based on the provided printed menu, not photographs of actual prepared food. Some thumbnails are representative; only ingredients with layer assets appear in the live stack.

## Live ingredient layers
All 62 selectable protein, cheese, topping and sauce options use transparent WebP layers. New solid ingredient imagery is generated from ingredient cutouts; sauces and seasonings use illustrative overlays. The six featured cards display in three columns of two cards (cold cuts, hot subs, vegan), and stack on mobile. The preview uses SVG auto-fit. Prices and Toast status remain unchanged.
