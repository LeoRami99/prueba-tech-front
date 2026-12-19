# Giunti Psychometrics Italia — Landing Catalogo (Versione A: Next.js)

Implementación de la **Versión A** de la prueba técnica Frontend Developer para **Giunti Psychometrics**: landing de catálogo de tests psicológicos y cursos de formación en italiano, desarrollada con **Next.js (App Router)**, **Tailwind CSS 4** y **TypeScript (`strict: true`)** bajo una arquitectura **Feature-Based**.

---

## Stack Técnico

| Requisito | Implementación |
| :--- | :--- |
| **Framework** | Next.js 16 (App Router, React Server Components + Client Islands) |
| **Estilos** | Tailwind CSS 4 (`@theme inline` sincronizado con variables CSS semánticas) |
| **Lenguaje** | TypeScript 5 en modo estricto (`"strict": true`) |
| **Datos** | Constantes tipadas con *Discriminated Unions* en `data/` (`TestProduct \| CourseProduct`) |
| **Accesibilidad** | WCAG 2.1 AA (*Skip Link*, `<dialog>` nativo, `aria-live`, `aria-pressed`, `aria-invalid`, navegación por teclado) |
| **Responsive** | Mobile (`375 px`), Tablet (`768 px`), Desktop (`1280 px+`) |

---

## Instalación y Ejecución

### 1. Entrar al directorio de la Versión A
```bash
cd version-a
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Levantar el servidor de desarrollo
```bash
npm run dev
```
Abre en tu navegador: **[http://localhost:3000](http://localhost:3000)**

### 4. Compilar y ejecutar en modo producción
```bash
npm run build
npm start
```

---

## Arquitectura Feature-Based

```text
version-a/
├── app/
│   ├── layout.tsx                   # RootLayout: metadatos SEO, fuentes, anti-FOUC de tema y Skip Link WCAG
│   ├── page.tsx                     # Composición principal y grafo JSON-LD Schema.org
│   ├── globals.css                  # Tokens de identidad visual Giunti Psychometrics (claro / oscuro)
│   ├── robots.ts                    # Reglas de indexación
│   └── sitemap.ts                   # Sitemap XML generado dinámicamente
├── data/
│   ├── catalog.ts                   # 12 productos ficticios en 4 categorías con tipos discriminados
│   ├── navbar.ts                    # Navegación principal, grupos del footer y redes sociales
│   └── seo.ts                       # Configuración SEO centralizada
├── components/
│   ├── layout/                      # Header, Navbar, Hero, Footer (RSC) y FooterFilterLink (Client Leaf)
│   └── ui/                          # Primitivas tipadas: BrandLogo (SVG), Button, Dialog, HeroVisual, Input, Textarea, ThemeToggle
├── features/
│   ├── catalog/
│   │   ├── components/              # CatalogSection, CatalogFilters, ProductGrid, ProductCard, ProductDetailDialog
│   │   ├── context/                 # CatalogProvider (estado compartido de búsqueda, categoría y carrito)
│   │   ├── utils/formatters.ts      # Formato euro italiano determinista (1.250,00 €) y normalización sin tildes
│   │   └── index.ts                 # API pública del módulo catalog
│   └── contact/
│       ├── components/              # FormSection, Form
│       ├── validation.ts            # Reglas puras de validación client-side en italiano
│       └── index.ts                 # API pública del módulo contact
└── hooks/
    ├── useCarousel.ts               # Control de carrusel horizontal con CSS scroll-snap en móvil
    └── useDialog.ts                 # Ciclo de vida accesible para <dialog> nativo
```

---

## Decisiones Técnicas y Mejoras UX

1. **Tipado estricto con uniones discriminadas (`TestProduct | CourseProduct`):** Garantiza en tiempo de compilación que los tests exijan `author`, `ageRange` y formato `Cartaceo | Digitale`, mientras que los cursos exijan `instructor`, `startDate` y formato `Corso online | In presenza`.
2. **Formateo italiano determinista SSR/CSR:** `formatEuroIT` y `formatItalianDate` producen salidas idénticas en Node.js y navegador (`1.250,00 €`, `15 settembre 2026`), eliminando discrepancias de hidratación de `Intl`.
3. **Server Components + Islas Cliente mínimas:** Secciones estáticas como `Hero`, `FormSection` y `Footer` permanecen como Server Components, delegando interactividad puntual a hojas cliente (`FooterFilterLink`, `CatalogSection`, `Form`).
4. **Mejoras sobre la referencia visual (`giuntipsy.com/it-it`):**
   - Buscador sincronizado entre Header (desktop y móvil) y Catálogo, tolerante a mayúsculas y tildes (`"eta"` encuentra `"Età"`).
   - Contadores dinámicos en vivo dentro de cada *pill* de categoría.
   - Carrito interactivo con contador en Header y resumen de importe total en euros.
   - Modal nativo `<dialog>` para inspeccionar la ficha completa de los cursos (`Scopri di più`) y añadirlos al carrito.
   - Tema claro / oscuro sincronizado con preferencia del sistema y persistencia sin parpadeo inicial.
