# TecnoLab Mendoza - Landing Page

Landing page de alta conversión para TecnoLab Mendoza, servicio técnico Apple especializado.

## Tech Stack

- **Framework:** Astro 6 con TypeScript
- **Estilos:** Tailwind CSS v4
- **Componentes interactivos:** React (para FAQ accordion)
- **SEO:** Sitemap, JSON-LD (LocalBusiness + FAQPage)
- **Analytics placeholders:** GA4, Meta Pixel, GTM

## Inicio rápido

```bash
npm install
npm run dev
```

## Desarrollo

```bash
npm run dev     # Servidor local en http://localhost:4321
npm run build   # Build de producción
npm run preview # Preview del build
```

## Dónde reemplazar placeholders

### Datos de contacto
`src/data/siteConfig.ts` - Todos los datos centralised (WhatsApp, email, direcciones, horarios, redes sociales)

### Reseñas de Google
`src/content/reviews/` - Archivos JSON individuales (1.json, 2.json, etc.)

### Preguntas frecuentes
`src/content/faq/` - Archivos JSON individuales

### Servicios
`src/content/services/` - Archivos JSON individuales

### Imágenes
Buscar `<!-- PLACEHOLDER:` en los componentes para ubicar las imágenes que necesitan reemplazarse:
- Hero section
- About section
- Gallery section

### Logo
El logo actual es un placeholder SVG en `public/favicon.svg`. Reemplazalo con el logo real de la marca.

## Configuración de Analytics

### GA4
Buscar `G-XXXXXXXXXX` en `src/layouts/Layout.astro` y reemplazar con tu ID de GA4.

### Meta Pixel
Buscar `XXXXXXXXXX` y reemplazar con tu ID de Meta Pixel.

### GTM
Buscar `GTM-XXXXXXX` y reemplazar con tu ID de GTM.

## Personalización de colores

Editar `src/styles/globals.css` sección `@theme`:

```css
--color-primary: #ffffff;
--color-secondary: #1992df;
--color-accent: #25D366;
--color-dark: #00000c;
```

## Agregar nuevo servicio

1. Crear `src/content/services/N.json` con el formato:
```json
{
  "title": "Nombre del servicio",
  "description": "Descripción breve",
  "icon": "smartphone",
  "features": ["Feature 1", "Feature 2"],
  "featured": false
}
```

2. Icons disponibles: `smartphone`, `laptop`, `tablet`, `shopping-bag`, `box`, `hard-drive`

## Deploy

### Vercel
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod
```

### GitHub Pages
El proyecto está listo para deploy estático. Configurá GitHub Actions o usá deploy manual.

## Estructura del proyecto

```
src/
├── components/
│   ├── layout/          # Navbar, Footer, FloatingWhatsApp, BackToTop
│   ├── sections/        # Secciones de la landing
│   └── interactive/     # Componentes React (FAQ accordion)
├── content/
│   ├── reviews/         # Reseñas de Google
│   ├── faq/            # Preguntas frecuentes
│   └── services/       # Servicios ofrecidos
├── data/
│   └── siteConfig.ts   # Configuración centralizada
├── layouts/
│   └── Layout.astro    # Layout principal con SEO
├── pages/
│   └── index.astro     # Página principal
└── styles/
    └── globals.css      # Estilos globales y theme
```

## API de WhatsApp

Cada botón de WhatsApp tiene un mensaje personalizado según la sección:
- Hero: "Hola! Vi tu web y me interesa el servicio técnico de Apple"
- Servicios: "Hola! Quiero saber más sobre los servicios de reparación"
- etc.

Para modificar, editar `src/data/siteConfig.ts` → `whatsappMessages`.