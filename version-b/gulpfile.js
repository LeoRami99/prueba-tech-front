/**
 * Gulp Build Pipeline — Giunti Psychometrics Italia (Versione B)
 *
 * Compila la arquitectura Stylus (BEM + Feature-Based) hacia public/assets/css/app.css
 * y empaqueta jQuery + los módulos interactivos feature-based hacia public/assets/js/.
 */

const fs = require("node:fs/promises");
const path = require("node:path");
const { series, parallel, watch } = require("gulp");
const stylus = require("stylus");
const CleanCSS = require("clean-css");
const terser = require("terser");

const isProduction = process.argv.includes("--production");

const PATHS = {
  stylusEntry: path.resolve(__dirname, "resources/stylus/app.styl"),
  stylusWatch: "resources/stylus/**/*.styl",
  cssOutDir: path.resolve(__dirname, "public/assets/css"),
  cssOutFile: path.resolve(__dirname, "public/assets/css/app.css"),

  jquerySrc: path.resolve(
    __dirname,
    "node_modules/jquery/dist/jquery.min.js"
  ),
  jsModules: [
    "resources/js/utils/formatters.js",
    "resources/js/components/theme-toggle.js",
    "resources/js/components/header.js",
    "resources/js/features/catalog/carousel.js",
    "resources/js/features/catalog/detail-dialog.js",
    "resources/js/features/catalog/catalog.js",
    "resources/js/features/contact/validation.js",
    "resources/js/features/contact/contact-form.js",
    "resources/js/app.js",
  ],
  jsWatch: "resources/js/**/*.js",
  jsOutDir: path.resolve(__dirname, "public/assets/js"),
  jqueryOutFile: path.resolve(__dirname, "public/assets/js/jquery.min.js"),
  jsOutFile: path.resolve(__dirname, "public/assets/js/app.js"),
};

/**
 * Limpia los artefactos previos en public/assets.
 */
async function clean() {
  await fs.rm(path.resolve(__dirname, "public/assets"), {
    recursive: true,
    force: true,
  });
}

/**
 * Compila resources/stylus/app.styl -> public/assets/css/app.css
 */
async function styles() {
  const source = await fs.readFile(PATHS.stylusEntry, "utf8");
  const stylusRoot = path.dirname(PATHS.stylusEntry);

  const compiledCss = await new Promise((resolve, reject) => {
    const renderer = stylus(source)
      .set("filename", PATHS.stylusEntry)
      .set("paths", [stylusRoot])
      .set("include css", true);

    if (!isProduction) {
      renderer.set("sourcemap", { inline: true });
    }

    renderer.render((err, css) => {
      if (err) {
        reject(err);
        return;
      }
      resolve(css);
    });
  });

  let finalCss = compiledCss;

  if (isProduction) {
    const minified = new CleanCSS({ level: 2 }).minify(compiledCss);
    if (minified.errors.length > 0) {
      throw new Error(minified.errors.join("\n"));
    }
    finalCss = minified.styles;
  }

  await fs.mkdir(PATHS.cssOutDir, { recursive: true });
  await fs.writeFile(PATHS.cssOutFile, finalCss, "utf8");
}

/**
 * Copia jQuery desde node_modules a public/assets/js/jquery.min.js
 */
async function vendorScripts() {
  await fs.mkdir(PATHS.jsOutDir, { recursive: true });
  await fs.copyFile(PATHS.jquerySrc, PATHS.jqueryOutFile);
}

/**
 * Concatena (y minifica en producción) los módulos jQuery feature-based en public/assets/js/app.js
 */
async function appScripts() {
  const chunks = [];

  for (const relPath of PATHS.jsModules) {
    const absPath = path.resolve(__dirname, relPath);
    const content = await fs.readFile(absPath, "utf8");
    chunks.push(`/* === ${relPath} === */\n${content}`);
  }

  let bundle = `(function (window, document, $) {\n  "use strict";\n\n${chunks.join(
    "\n\n"
  )}\n})(window, document, window.jQuery);\n`;

  if (isProduction) {
    const result = await terser.minify(bundle, {
      compress: { passes: 2 },
      format: { comments: false },
    });
    if (result.code) {
      bundle = result.code;
    }
  }

  await fs.mkdir(PATHS.jsOutDir, { recursive: true });
  await fs.writeFile(PATHS.jsOutFile, bundle, "utf8");
}

const scripts = parallel(vendorScripts, appScripts);
const build = series(clean, parallel(styles, scripts));

function watchFiles() {
  watch(PATHS.stylusWatch, styles);
  watch(PATHS.jsWatch, appScripts);
}

exports.clean = clean;
exports.styles = styles;
exports.scripts = scripts;
exports.build = build;
exports.watch = series(build, watchFiles);
exports.default = build;
