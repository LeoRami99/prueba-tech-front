# Giunti Psychometrics Italia — Landing Catalogo (Versione B: Laravel)

Implementación de la **Versión B** de la prueba técnica Frontend Developer para **Giunti Psychometrics**: landing de catálogo de tests psicológicos y cursos de formación en italiano, construida sobre **Laravel (9+)**, **Blade**, **Stylus (BEM)**, **jQuery** y **Gulp**, manteniendo paridad visual, funcional y arquitectónica (*feature-based*) con la **Versión A (Next.js)**.

---

## Stack Técnico

| Capa | Tecnología | Detalle |
| :--- | :--- | :--- |
| **Framework** | Laravel 11 / 12 (`^11.0 \|\| ^12.0`) | Compatible con el requisito **Laravel 9+** y PHP 8.2+ |
| **Templates** | Blade | Layout maestro (`layouts.app`), secciones (`@section` / `@yield`), stacks y partials reutilizables |
| **Preprocesador CSS** | Stylus (`resources/stylus/`) | Arquitectura modular con nomenclatura estricta **BEM (Block Element Modifier)** |
| **Interactividad** | jQuery 3.7 (`resources/js/`) | Filtrado por categoría, buscador en vivo, carrito, carrusel móvil, modal `<dialog>` y validación del formulario |
| **Build Tool** | Gulp 5 (`gulpfile.js`) | Compilación de Stylus, minificación CSS (`clean-css`), empaquetado/minificación JS (`terser`) y modo `watch` |
| **Accesibilidad** | WCAG 2.1 AA | Contraste verificado, navegación por teclado (`:focus-visible`), `aria-live`, `aria-pressed`, `aria-invalid`, `<dialog>` nativo y textos `alt` |

---

## 1. Requisitos Previos

Para instalar y levantar el proyecto necesitas:

- **PHP >= 8.2** (con extensiones estándar de Laravel: `mbstring`, `xml`, `ctype`, `json`, `openssl`, `tokenizer`, `fileinfo`)
- **Composer >= 2.x**
- **Node.js >= 18.x** y **npm >= 9.x**

> **Nota para macOS (si aún no tienes PHP o Composer instalados):**
> ```bash
> brew install php composer
> php -v
> composer -V
> ```
> *(En Windows puedes usar [Laravel Herd](https://herd.laravel.com/windows) o XAMPP + Composer; en Ubuntu/Debian: `sudo apt install php php-cli php-mbstring php-xml php-curl unzip composer`).*

---

## 2. Paso a Paso de Instalación y Ejecución (Laravel + Gulp)

Sigue estrictamente estos pasos en orden desde tu terminal:

### Paso 1: Entrar al directorio de la Versión B
```bash
cd version-b
```

### Paso 2: Instalar las dependencias PHP con Composer
```bash
composer install
```

### Paso 3: Configurar las variables de entorno de Laravel
Copia el archivo de entorno base `.env.example` hacia `.env` (ya viene preconfigurado con `SESSION_DRIVER=file` y `CACHE_STORE=file` para no requerir configuración de base de datos externa):
```bash
cp .env.example .env
```

### Paso 4: Generar la clave de cifrado de la aplicación (`APP_KEY`)
```bash
php artisan key:generate
```

### Paso 5: Instalar las dependencias Frontend (Gulp, Stylus y jQuery)
```bash
npm install
```

### Paso 6: Compilar los estilos Stylus y scripts jQuery con Gulp
Para generar los assets optimizados de producción en `public/assets/css/app.css` y `public/assets/js/`:
```bash
npm run build
```
*(Equivalente directo con Gulp CLI: `npx gulp build --production`).*

### Paso 7: Levantar el servidor local de Laravel
```bash
php artisan serve
```
Abre en tu navegador: **[http://127.0.0.1:8000](http://127.0.0.1:8000)**

---

## 3. Flujo de Desarrollo (Watch Mode y Tests)

- **Modo desarrollo con recarga de assets en vivo (Gulp Watch):**
  Deja corriendo en una primera terminal el servidor de Laravel (`php artisan serve`) y en una segunda terminal ejecuta:
  ```bash
  npm run dev
  ```
  *(Ejecuta `gulp watch`: recompila automáticamente cualquier cambio en `resources/stylus/**/*.styl` con sourcemaps y `resources/js/**/*.js`).*

- **Tareas individuales de Gulp disponibles:**
  ```bash
  npx gulp styles   # Compila únicamente Stylus -> public/assets/css/app.css
  npx gulp scripts  # Empaqueta únicamente jQuery + módulos JS -> public/assets/js/
  npx gulp build    # Limpia y compila todos los assets
  npx gulp watch    # Vigila cambios en Stylus y JS
  ```

- **Ejecutar pruebas automatizadas de Laravel (PHPUnit):**
  ```bash
  php artisan test
  ```

---

## 4. Arquitectura Feature-Based (Espejo de Versión A)

El proyecto replica la misma separación modular *feature-based* de la Versión A (Next.js) adaptada idiomáticamente a Laravel, Blade, Stylus y jQuery:

```text
version-b/
├── app/
│   ├── Data/
│   │   ├── CatalogData.php              # 12 productos ficticios y 4 categorías (espejo de data/catalog.ts)
│   │   ├── NavbarData.php               # Navegación, CTA Accedi, grupos de footer y redes (data/navbar.ts)
│   │   └── SeoData.php                  # Metadatos SEO y grafo JSON-LD Schema.org (data/seo.ts)
│   ├── Features/
│   │   └── Catalog/
│   │       └── Support/
│   │           └── CatalogFormatter.php # Formato euro italiano (1.250,00 €), fechas en italiano y normalización
│   └── Http/Controllers/
│       └── LandingController.php        # Controlador invocable para la landing de catálogo
├── resources/
│   ├── views/
│   │   ├── layouts/
│   │   │   └── app.blade.php            # Layout maestro HTML5, SEO, Google Fonts y anti-FOUC de tema
│   │   ├── pages/
│   │   │   └── landing.blade.php        # Vista principal que extiende layouts.app por secciones
│   │   ├── partials/
│   │   │   ├── layout/                  # Secciones globales: header, navbar, hero, footer
│   │   │   └── ui/                      # Partials UI reutilizables: brand-logo, button, dialog, hero-visual, icon, input, textarea, theme-toggle
│   │   └── features/
│   │       ├── catalog/                 # Feature Catalog: catalog-section, catalog-filters, product-grid, product-card, product-detail-dialog
│   │       └── contact/                 # Feature Contact: form-section, form
│   ├── stylus/
│   │   ├── app.styl                     # Entrypoint Stylus
│   │   ├── base/                        # _tokens.styl, _mixins.styl, _reset.styl
│   │   ├── components/
│   │   │   ├── layout/                  # _header.styl, _navbar.styl, _hero.styl, _footer.styl
│   │   │   └── ui/                      # _brand-logo.styl, _button.styl, _dialog.styl, _field.styl, _hero-visual.styl, _theme-toggle.styl
│   │   └── features/
│   │       ├── catalog/                 # _catalog-section.styl, _catalog-filters.styl, _product-grid.styl, _product-card.styl, _product-detail-dialog.styl
│   │       └── contact/                 # _contact-section.styl, _contact-form.styl
│   └── js/
│       ├── app.js                       # Inicialización jQuery
│       ├── utils/formatters.js          # Formateadores client-side en italiano
│       ├── components/                  # theme-toggle.js, header.js
│       └── features/
│           ├── catalog/                 # catalog.js, carousel.js, detail-dialog.js
│           └── contact/                 # validation.js, contact-form.js
├── public/
│   ├── assets/                          # Artefactos compilados por Gulp (css/app.css, js/jquery.min.js, js/app.js)
│   └── images/girl-book.webp            # Recurso visual optimizado del Hero
└── gulpfile.js                          # Pipeline Gulp 5 (Stylus + CleanCSS + Terser + Watch)
```

---

## 5. Identidad Visual y Mejoras Respecto de la Referencia

### Tokens oficiales aplicados
- **Primario:** `#1B4F8A` (`--primary`)
- **Texto:** `#0F2D52` (`--foreground`)
- **Acento:** `#0EA5E9` (`--accent`)
- **Fondo:** `#EFF6FF` (`--background`)
- **Modo oscuro sincronizado:** `#050B14` (`--background`) / `#0B1526` (`--surface`) sin parpadeo inicial (anti-FOUC).

### Mejoras UX y técnicas implementadas
1. **Búsqueda en vivo sincronizada y tolerante a tildes:** Los buscadores del Header (desktop y drawer móvil) y de la sección Catálogo están sincronizados en tiempo real y normalizan diacríticos (`"eta"` encuentra `"Età"`, `"abilita"` encuentra `"Abilità"`).
2. **Contadores dinámicos por categoría:** Las *pills* de categoría (`Tutti`, `Clinica e Neuropsicologia`, `Scuola ed Età evolutiva`, `Lavoro e Organizzazioni`, `Formazione`) actualizan sus conteos en vivo según el término buscado.
3. **Carrito interactivo con formato monetario italiano:** Permite añadir/quitar tests (`Aggiungi al carrello` / `Nel carrello`), sincronizando el badge del Header y un resumen vivo con importe total formateado (`1.250,00 €`).
4. **Modal nativo `<dialog>` para cursos (`Scopri di più`):** Muestra ficha completa con docente, fecha de inicio en italiano, porcentaje de ahorro y acción directa al carrito, con cierre por `Escape`, botón o clic en backdrop.
5. **Pista híbrida responsiva:** Carrusel táctil `scroll-snap` con controles e indicadores en móvil (`375 px`), grilla de 2 columnas en tablet (`768 px`) y 3 columnas en desktop (`1280 px+`).
