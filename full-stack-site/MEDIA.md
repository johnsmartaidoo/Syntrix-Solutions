# Syntrix media assets

The published website uses the generated 4.24-second hero animation and exact-frame posters hosted with the live site. To reconstruct the local public media folder, download these assets into `public/assets/world/`:

- Desktop hero video: https://syntrix-solutions.higgsfield.app/assets/world/syntrix-hero.mp4
- Mobile hero video: https://syntrix-solutions.higgsfield.app/assets/world/syntrix-hero-mobile.mp4
- Desktop first-frame poster: https://syntrix-solutions.higgsfield.app/assets/world/syntrix-hero-poster.jpg
- Mobile first-frame poster: https://syntrix-solutions.higgsfield.app/assets/world/syntrix-hero-mobile-poster.jpg

The source bundle intentionally excludes large binary video and raster assets. The SVG brand mark and social-cover source are included. Reuse these assets and keep the desktop and mobile clip/poster pairings aligned in `src/scroll-scrub-scenes.tsx`.
