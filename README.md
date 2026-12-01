# Landing Immunocal · React + Vite

## Uso
```bash
npm install
npm run dev      # desarrollo en http://localhost:5173
npm run build    # genera la carpeta dist/ lista para publicar
npm run preview  # revisa el build
```

## Estructura
- `src/data/site.js` — nombre del consultor, teléfono y enlaces oficiales (**edita aquí**).
- `src/data/products.js` — Immunocal, Platinum y Optimizer, tabla comparativa y pasos del combo.
- `src/data/content.js` — testimonios, videos, avales y textos de apoyo.
- `src/components/` — una sección por componente (Navbar, Hero, Products, Testimonials, Faq…).
- `src/hooks/useInView.js` — animaciones al hacer scroll.
- `src/styles/global.css` — estilos y diseño responsive.
- `src/assets/` — imágenes de producto.

## Publicar
`npm run build` y sube el contenido de `dist/` (Netlify, Vercel, GitHub Pages, hosting propio).
`base: './'` en `vite.config.js` permite publicarlo en una subcarpeta.
