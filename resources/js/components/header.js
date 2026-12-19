GiuntiApp.initHeader = function initHeader() {
  const $header = $("[data-header]");
  if (!$header.length) return;

  const $mobileMenuToggle = $header.find("[data-mobile-menu-toggle]");
  const $mobileMenuPanel = $header.find("[data-mobile-menu-panel]");
  const $menuIconOpen = $header.find("[data-menu-icon-open]");
  const $menuIconClose = $header.find("[data-menu-icon-close]");

  const $mobileSearchToggle = $header.find("[data-mobile-search-toggle]");
  const $mobileSearchPanel = $header.find("[data-mobile-search-panel]");
  const $mobileSearchInput = $header.find("[data-mobile-search-input]");

  let mobileMenuOpen = false;
  let mobileSearchOpen = false;

  function setMobileMenu(open) {
    mobileMenuOpen = Boolean(open);
    $mobileMenuPanel.prop("hidden", !mobileMenuOpen);
    $mobileMenuToggle
      .attr("aria-expanded", mobileMenuOpen ? "true" : "false")
      .attr("aria-label", mobileMenuOpen ? "Chiudi menu" : "Apri menu");
    $menuIconOpen.prop("hidden", mobileMenuOpen);
    $menuIconClose.prop("hidden", !mobileMenuOpen);
  }

  function setMobileSearch(open) {
    mobileSearchOpen = Boolean(open);
    $mobileSearchPanel.prop("hidden", !mobileSearchOpen);
    $mobileSearchToggle
      .attr("aria-expanded", mobileSearchOpen ? "true" : "false")
      .attr(
        "aria-label",
        mobileSearchOpen ? "Chiudi ricerca prodotti" : "Apri ricerca prodotti"
      );

    if (mobileSearchOpen) {
      $mobileSearchInput.trigger("focus");
    }
  }

  function updateScrolledState() {
    $header.toggleClass("header--scrolled", window.scrollY > 0);
  }

  updateScrolledState();
  $(window).on("scroll", updateScrolledState);

  $mobileMenuToggle.on("click", function () {
    const next = !mobileMenuOpen;
    setMobileSearch(false);
    setMobileMenu(next);
  });

  $mobileSearchToggle.on("click", function () {
    const next = !mobileSearchOpen;
    setMobileMenu(false);
    setMobileSearch(next);
  });

  $header.on("click", "[data-mobile-nav-link], [data-mobile-auth-btn]", function () {
    setMobileMenu(false);
  });

  $(document).on("click", "[data-nav-category]", function () {
    const category = $(this).attr("data-nav-category");
    if (category) {
      $(document).trigger("giunti:select-category", [category]);
    }
  });

  $header.on("submit", "[data-header-search-form]", function (event) {
    event.preventDefault();
    setMobileSearch(false);
    const catalogEl = document.getElementById("catalogo");
    if (catalogEl && catalogEl.scrollIntoView) {
      const reduced =
        window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      catalogEl.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    }
  });

  $(document).on("mousedown", function (event) {
    if (!mobileMenuOpen && !mobileSearchOpen) return;
    if (!$header[0].contains(event.target)) {
      setMobileMenu(false);
      setMobileSearch(false);
    }
  });

  $(document).on("keydown", function (event) {
    if (event.key === "Escape" && (mobileMenuOpen || mobileSearchOpen)) {
      setMobileMenu(false);
      setMobileSearch(false);
    }
  });
};
