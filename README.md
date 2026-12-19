# Prueba Técnica Frontend Developer — Giunti Psychometrics Italia

Entrega completa de la landing de catálogo de productos (**tests psicológicos y cursos de formación en italiano**) para **Giunti Psychometrics**, implementada en **dos stacks** con paridad visual, funcional y arquitectónica (*Feature-Based*):

- **[Versión A (`./version-a`)](./version-a/README.md):** Next.js 16 (App Router) · Tailwind CSS 4 · TypeScript (`strict: true`)
- **[Versión B (`./version-b`)](./version-b/README.md):** Laravel 11/12 (9+) · Blade · Stylus (BEM) · jQuery 3.7 · Gulp 5

---

## 1. Comparativa Arquitectónica (Paridad Feature-Based)

Ambas versiones comparten exactamente la misma arquitectura modular orientada por *features* (`catalog` y `contact`), los mismos tokens de diseño, los mismos 12 productos ficticios distribuidos en 4 categorías y el mismo comportamiento interactivo:

| Dimensión | Versión A (`version-a/`) | Versión B (`version-b/`) |
| :--- | :--- | :--- |
| **Framework & Render** | Next.js App Router (RSC + Client Components) | Laravel + Blade (`@extends`, `@section`, `@include`) |
| **Sistema de Estilos** | Tailwind CSS 4 + CSS Custom Properties | Stylus modular + nomenclatura estricta **BEM** |
| **Build Pipeline** | Next.js / Turbopack | **Gulp 5** (`stylus` + `clean-css` + `terser` + `watch`) |
| **Capa de Datos** | `data/catalog.ts`, `navbar.ts`, `seo.ts` | `app/Data/CatalogData.php`, `NavbarData.php`, `SeoData.php` |
| **Feature: Catálogo** | `features/catalog/` (React Context + Hooks) | `app/Features/Catalog/` + `resources/views/features/catalog/` + `resources/js/features/catalog/` (jQuery) |
| **Feature: Contacto** | `features/contact/` (Validación tipada TS) | `resources/views/features/contact/` + `resources/js/features/contact/` (Validación jQuery) |
| **Primitivas UI** | `components/ui/` (`Button`, `Input`, `Textarea`, `Dialog`, `BrandLogo`, `ThemeToggle`, `HeroVisual`) | `resources/views/partials/ui/` + `resources/stylus/components/ui/` |
| **Responsive** | Mobile `375px` · Tablet `768px` · Desktop `1280px+` | Mobile `375px` · Tablet `768px` · Desktop `1280px+` |

---

## 2. Identidad Visual y Mejoras Respecto de la Referencia (`giuntipsy.com/it-it`)

### Paleta oficial aplicada
| Token | Valor | Rol |
| :--- | :--- | :--- |
| **Primario** | `#1B4F8A` | Identidad principal, encabezados destacados, CTAs primarios y descuentos |
| **Texto** | `#0F2D52` | Tipografía principal de alto contraste (WCAG AA/AAA sobre `#EFF6FF` y `#FFFFFF`) |
| **Acento** | `#0EA5E9` | Indicadores de foco accesible (`:focus-visible`), estados activos e iconos destacados |
| **Fondo** | `#EFF6FF` | Superficie base clínica y luminosa |

### Mejoras UX/UI incorporadas sobre la referencia
1. **Jerarquía clara en las cards de producto:** Badge de formato con icono semántico (`Cartaceo`, `Digitale`, `Corso online`, `In presenza`), píldora de porcentaje de ahorro (`-21%`), metadatos estructurados con `<dl>` (autor/docente y rango de edad o fecha de inicio en italiano) y precio original tachado junto al precio con descuento en formato italiano (`1.250,00 €`).
2. **Buscador en vivo sincronizado e insensible a tildes:** Integrado tanto en el Header (desktop y panel móvil) como en la barra del catálogo; normaliza diacríticos (`"eta"` encuentra `"Età"`, `"abilita"` encuentra `"Abilità"`) sin recargar la página.
3. **Filtrado por categoría con contadores vivos:** *Pills* para `Tutti`, `Clinica e Neuropsicologia`, `Scuola ed Età evolutiva`, `Lavoro e Organizzazioni` y `Formazione` que recalculan sus conteos según la búsqueda activa, además de enlaces rápidos desde el Navbar y el Footer.
4. **Carrito interactivo y modal `<dialog>` de detalle:** Permite añadir/quitar tests (`Aggiungi al carrello` / `Nel carrello`) actualizando el contador del Header y el subtotal en euros, e inspeccionar los cursos mediante un modal nativo `<dialog>` (`Scopri di più`).
5. **Experiencia móvil híbrida y modo oscuro sin FOUC:** Carrusel táctil `scroll-snap` con controles e indicadores en móvil (`375 px`), grilla de 2 columnas en tablet (`768 px`) y 3 columnas en desktop (`1280 px+`), más selector de tema claro/oscuro persistente.

---

## 3. Accesibilidad (WCAG 2.1 AA)

- **Navegación por teclado completa:** Enlace de salto directo al contenido principal (*"Salta al contenuto principale"*), anillos `:focus-visible` de alto contraste (`#0EA5E9`) y cierre con `Escape` en menús móviles y modal `<dialog>`.
- **Semántica y lectores de pantalla:** Regiones `aria-live="polite"` para contadores de resultados, subtotal del carrito y estado de envío del formulario; `aria-pressed` en filtros y botones de carrito; `aria-invalid` + `aria-describedby` + `role="alert"` en errores de validación; textos `alt` descriptivos en todas las imágenes e isotipo SVG propio sin dependencias externas.

---

## 4. Guía Rápida de Ejecución

### Versión A — Next.js (`http://localhost:3000`)
```bash
cd version-a
npm install
npm run dev
```

### Versión B — Laravel + Gulp (`http://127.0.0.1:8000`)
*(Consulta el detalle completo paso a paso y prerrequisitos en [`version-b/README.md`](./version-b/README.md)):*
```bash
cd version-b
composer install
cp .env.example .env
php artisan key:generate
npm install
npm run build
php artisan serve
```
