# Prueba Técnica Frontend Developer — Giunti Psychometrics Italia

Entrega completa de la landing de catálogo de productos (**tests psicológicos y cursos de formación en italiano**) para **Giunti Psychometrics**, implementada en **dos stacks** con paridad visual, funcional y arquitectónica (*Feature-Based*):

- **[Versión A (`./version-a`)](./version-a/README.md):** Next.js 16 (App Router) · Tailwind CSS 4 · TypeScript (`strict: true`)
- **[Versión B (`./version-b`)](./version-b/README.md):** Laravel 11/12 (9+) · Blade · Stylus (BEM) · jQuery 3.7 · Gulp 5

---

## 1. Comparativa arquitectónica (paridad Feature-Based)

Ambas versiones comparten la misma arquitectura modular orientada por *features* (`catalog` y `contact`), los mismos tokens de diseño, los mismos 12 productos ficticios distribuidos en cuatro categorías y el mismo comportamiento interactivo:

| Dimensión | Versión A (`version-a/`) | Versión B (`version-b/`) |
| :--- | :--- | :--- |
| **Framework y renderizado** | Next.js App Router (RSC + Client Components) | Laravel + Blade (`@extends`, `@section`, `@include`) |
| **Sistema de estilos** | Tailwind CSS 4 + CSS Custom Properties | Stylus modular + nomenclatura estricta **BEM** |
| **Build pipeline** | Next.js / Turbopack | **Gulp 5** (`stylus` + `clean-css` + `terser` + `watch`) |
| **Capa de datos** | `data/catalog.ts`, `navbar.ts`, `seo.ts` | `app/Data/CatalogData.php`, `NavbarData.php`, `SeoData.php` |
| **Feature: Catálogo** | `features/catalog/` (React Context + Hooks) | `app/Features/Catalog/` + `resources/views/features/catalog/` + `resources/js/features/catalog/` (jQuery) |
| **Feature: Contacto** | `features/contact/` (validación tipada con TS) | `resources/views/features/contact/` + `resources/js/features/contact/` (validación con jQuery) |
| **Primitivas UI** | `components/ui/` (`Button`, `Input`, `Textarea`, `Dialog`, `BrandLogo`, `ThemeToggle`, `HeroVisual`) | `resources/views/partials/ui/` + `resources/stylus/components/ui/` |
| **Responsive** | Mobile `375px` · Tablet `768px` · Desktop `1280px+` | Mobile `375px` · Tablet `768px` · Desktop `1280px+` |

---

## 2. Identidad visual y mejoras respecto de la referencia (`giuntipsy.com/it-it`)

### Paleta oficial aplicada

| Token | Valor | Rol |
| :--- | :--- | :--- |
| **Primario** | `#1B4F8A` | Identidad principal, encabezados destacados, CTA primarios y descuentos |
| **Texto** | `#0F2D52` | Tipografía principal de alto contraste (WCAG AA/AAA sobre `#EFF6FF` y `#FFFFFF`) |
| **Acento** | `#0EA5E9` | Indicadores de foco accesible (`:focus-visible`), estados activos e iconos destacados |
| **Fondo** | `#EFF6FF` | Superficie base clínica y luminosa |

### Mejoras UX/UI incorporadas sobre la referencia

1. **Jerarquía clara en las cards de producto:** badge de formato con icono semántico (`Cartaceo`, `Digitale`, `Corso online`, `In presenza`), píldora de porcentaje de ahorro (`-21%`), metadatos estructurados con `<dl>` (autor/docente y rango de edad o fecha de inicio en italiano) y precio original tachado junto al precio con descuento en formato italiano (`1.250,00 €`).
2. **Buscador en vivo sincronizado e insensible a tildes:** integrado tanto en el header (escritorio y panel móvil) como en la barra del catálogo; normaliza diacríticos (`"eta"` encuentra `"Età"` y `"abilita"` encuentra `"Abilità"`) sin recargar la página.
3. **Filtrado por categoría con contadores vivos:** *pills* para `Tutti`, `Clinica e Neuropsicologia`, `Scuola ed Età evolutiva`, `Lavoro e Organizzazioni` y `Formazione`, que recalculan sus conteos según la búsqueda activa, además de enlaces rápidos desde el navbar y el footer.
4. **Carrito interactivo y modal `<dialog>` de detalle:** permite añadir o quitar tests (`Aggiungi al carrello` / `Nel carrello`), actualizando el contador del header y el subtotal en euros, e inspeccionar los cursos mediante un modal nativo `<dialog>` (`Scopri di più`).
5. **Experiencia móvil híbrida y modo oscuro sin FOUC:** carrusel táctil `scroll-snap` con controles e indicadores en móvil (`375px`), grilla de dos columnas en tablet (`768px`) y tres columnas en desktop (`1280px+`), además de un selector de tema claro/oscuro persistente.

---

## 3. Accesibilidad (WCAG 2.1 AA)

- **Navegación por teclado completa:** enlace de salto directo al contenido principal (*"Salta al contenuto principale"*), anillos `:focus-visible` de alto contraste (`#0EA5E9`) y cierre mediante `Escape` en el menú móvil y el modal `<dialog>`.
- **Semántica y lectores de pantalla:** regiones `aria-live="polite"` para los contadores de resultados, el subtotal del carrito y el estado de envío del formulario; `aria-pressed` en filtros y botones del carrito; `aria-invalid`, `aria-describedby` y `role="alert"` en errores de validación; textos `alt` descriptivos en todas las imágenes e isotipo SVG propio sin dependencias externas.

---

## 4. Uso de inteligencia artificial durante el desarrollo

La inteligencia artificial se utilizó como herramienta de apoyo para acelerar la construcción de ambas versiones. Las decisiones de arquitectura, experiencia de usuario, ajustes visuales y despliegue fueron definidas y supervisadas durante el desarrollo.

### Versión A — Next.js

Inicialmente configuré el proyecto con **React, Next.js y TypeScript**, aplicando una arquitectura **Feature-Based**. También definí como punto de partida los colores establecidos en la prueba técnica.

A partir de estas decisiones, solicité a la IA la generación de una estructura base que incluyera elementos como el header, el footer y los componentes principales. Posteriormente realicé ajustes manuales en los estilos y en la presentación visual para acercar el resultado al diseño planteado.

La funcionalidad del catálogo fue generada con asistencia de IA, respetando la arquitectura definida. Para manejar el estado global del carrito de compras se implementó **React Context**, permitiendo compartir su información entre los diferentes componentes de la aplicación.

Como decisión propia de UX responsive, en dispositivos móviles transformé el catálogo en un **carrusel horizontal** en lugar de conservar la cuadrícula. Esta solución reduce la longitud del desplazamiento vertical cuando existen muchos productos y facilita la exploración del contenido en pantallas pequeñas.

### Versión B — Laravel

Para la versión en Laravel utilicé como base el proyecto generado con inteligencia artificial, debido a que no contaba con experiencia previa en este framework.

Las instrucciones proporcionadas a la IA tomaron como referencia directa la versión desarrollada en Next.js. Se solicitó reproducir su estructura, componentes y comportamiento utilizando **Laravel, Blade, Stylus, jQuery y Gulp**, manteniendo la misma arquitectura por funcionalidades y la mayor paridad visual y funcional posible entre ambos stacks.

Este enfoque permitió trasladar la solución existente a un entorno tecnológico diferente, conservando los mismos componentes, reglas de interacción y criterios responsive.

---

## 5. Despliegue en producción

Ambas versiones se encuentran desplegadas en mi propio VPS con **Ubuntu Linux**, utilizando **Coolify** para la configuración, construcción y administración de los servicios:

- **Versión A — Next.js:** [https://react.zegiru.com](https://react.zegiru.com)
- **Versión B — Laravel:** [https://laravel.zegiru.com](https://laravel.zegiru.com)

---

## 6. Guía rápida de ejecución

### Versión A — Next.js (`http://localhost:3000`)

```bash
cd version-a
npm install
npm run dev
```

### Versión B — Laravel + Gulp (`http://127.0.0.1:8000`)

Consulta el detalle completo, los prerrequisitos y el paso a paso en [`version-b/README.md`](./version-b/README.md).

```bash
cd version-b
composer install
cp .env.example .env
php artisan key:generate
npm install
npm run build
php artisan serve
```
