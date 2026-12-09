# Jigme Thupten

My personal site, live at [jigm3.github.io](https://jigm3.github.io). It's built around a sand mandala: the home page is the mandala, and each of its rings opens a page, from my roots at the center out to contact on the fire ring.

- `index.html` is home: my name and the 3D sand mandala (Three.js)
- `roots.html`, `projects.html`, `community.html`, `work.html` and `contact.html` are the five ring pages
- `assets/` holds the shared styles and scripts, including the flowing watercolor background (a small WebGL shader)
- `img/` holds project screenshots, logos, the Roots photos and the Anatomy Type figures rendered from [Anatomy Type](https://github.com/jigm3/Anatomy-Type)

It's plain static files with no build step. Libraries load from public CDNs: Three.js r128 (cdnjs) and Anime.js 4.5.0 (jsDelivr), plus Google Fonts.
