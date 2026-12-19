$(function () {
  if (typeof GiuntiApp.initThemeToggle === "function") {
    GiuntiApp.initThemeToggle();
  }
  if (typeof GiuntiApp.initHeader === "function") {
    GiuntiApp.initHeader();
  }
  if (typeof GiuntiApp.initCatalog === "function") {
    GiuntiApp.initCatalog();
  }
  if (typeof GiuntiApp.initContactForm === "function") {
    GiuntiApp.initContactForm();
  }
});
