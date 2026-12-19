GiuntiApp.initCatalog = function initCatalog() {
  const $section = $("[data-catalog-section]");
  if (!$section.length) return;

  const formatters = GiuntiApp.formatters;
  const productsById = new Map();

  const rawJson = $("#catalog-products-data").text();
  if (rawJson) {
    try {
      const parsed = JSON.parse(rawJson);
      if (Array.isArray(parsed)) {
        parsed.forEach(function (item) {
          productsById.set(String(item.id), item);
        });
      }
    } catch (_err) {
      // Fallback silencioso si el bloque JSON fuese inválido
    }
  }

  const $searchInputs = $("[data-catalog-search]");
  const $searchClearBtns = $("[data-catalog-search-clear]");
  const $categoryPills = $section.find("[data-category-pill]");
  const $productItems = $section.find("[data-product-item]");
  const $filteredCount = $section.find("[data-filtered-count]");
  const $filteredLabel = $section.find("[data-filtered-label]");
  const $filterResetBtn = $section
    .find(".catalog-filters__status")
    .find("[data-reset-filters]");
  const $track = $section.find("[data-carousel-track]");
  const $emptyState = $section.find("[data-catalog-empty]");
  const $emptyMessage = $section.find("[data-catalog-empty-message]");

  const $headerCartLink = $("[data-cart-header-link]");
  const $headerCartBadge = $("[data-cart-header-badge]");
  const $cartSummary = $section.find("[data-cart-summary]");
  const $cartSummaryCount = $section.find("[data-cart-summary-count]");
  const $cartSummaryTotal = $section.find("[data-cart-summary-total]");

  const carousel = GiuntiApp.createCatalogCarousel(
    $section.find("[data-product-grid]")
  );

  let selectedCategory = "Tutti";
  let searchQuery = "";
  const cartIds = new Set();

  const detailDialog = GiuntiApp.createProductDetailDialog({
    onToggleCart: function (productId) {
      toggleCart(productId);
    },
  });

  function syncSearchControls(originEl) {
    const hasText = searchQuery.length > 0;
    $searchInputs.each(function () {
      if (this !== originEl && $(this).val() !== searchQuery) {
        $(this).val(searchQuery);
      }
    });
    $searchClearBtns.prop("hidden", !hasText);
  }

  function syncCategoryPills() {
    $categoryPills.each(function () {
      const $pill = $(this);
      const pillCat = $pill.attr("data-category-pill");
      const isActive = pillCat === selectedCategory;

      $pill
        .toggleClass("catalog-filters__pill--active", isActive)
        .attr("aria-pressed", isActive ? "true" : "false");

      $pill
        .find(".catalog-filters__pill-count")
        .toggleClass("catalog-filters__pill-count--active", isActive);
    });
  }

  function applyFilters() {
    const normalizedQuery = formatters.normalizeSearchText(searchQuery);
    const trimmedQuery = $.trim(searchQuery);
    const hasActiveFilters =
      selectedCategory !== "Tutti" || trimmedQuery.length > 0;

    const countsByCategory = {};
    $categoryPills.each(function () {
      const cat = $(this).attr("data-category-pill");
      if (cat && cat !== "Tutti") {
        countsByCategory[cat] = 0;
      }
    });

    let searchMatchedTotal = 0;
    let visibleCount = 0;

    $productItems.each(function () {
      const $item = $(this);
      const itemCategory = $item.attr("data-product-category") || "";
      const itemSearchName = $item.attr("data-product-search") || "";

      const matchesSearch =
        !normalizedQuery || itemSearchName.indexOf(normalizedQuery) !== -1;

      if (matchesSearch) {
        searchMatchedTotal += 1;
        if (Object.prototype.hasOwnProperty.call(countsByCategory, itemCategory)) {
          countsByCategory[itemCategory] += 1;
        }
      }

      const matchesCategory =
        selectedCategory === "Tutti" || itemCategory === selectedCategory;
      const isVisible = matchesSearch && matchesCategory;

      $item.prop("hidden", !isVisible);
      if (isVisible) {
        visibleCount += 1;
      }
    });

    // Actualiza contadores en pills
    $section.find('[data-category-count="Tutti"]').text(searchMatchedTotal);
    Object.keys(countsByCategory).forEach(function (cat) {
      $section
        .find('[data-category-count="' + cat.replace(/"/g, '\\"') + '"]')
        .text(countsByCategory[cat]);
    });

    // Actualiza estado superior y botón Reimposta filtri
    $filteredCount.text(visibleCount);
    $filteredLabel.text(
      visibleCount === 1 ? "prodotto disponibile" : "prodotti disponibili"
    );
    $filterResetBtn.prop("hidden", !hasActiveFilters);

    // Estado vacío vs pista de productos
    if (visibleCount === 0) {
      $track.prop("hidden", true);
      $emptyMessage.text(
        trimmedQuery
          ? 'Non ci sono test o corsi corrispondenti a "' +
              trimmedQuery +
              '" nella categoria selezionata.'
          : "Non ci sono prodotti disponibili per i filtri selezionati."
      );
      $emptyState.prop("hidden", false);
    } else {
      $emptyState.prop("hidden", true);
      $track.prop("hidden", false);
    }

    carousel.refresh(true);
  }

  function updateCartUI() {
    const count = cartIds.size;
    let total = 0;

    cartIds.forEach(function (id) {
      const item = productsById.get(id);
      if (item) {
        total += Number(item.discountedPrice) || 0;
      }
    });

    // Header badge & aria-label
    if (count > 0) {
      $headerCartBadge.text(count).prop("hidden", false);
      $headerCartLink.attr(
        "aria-label",
        "Carrello (" + count + " prodotti selezionati)"
      );
    } else {
      $headerCartBadge.prop("hidden", true);
      $headerCartLink.attr("aria-label", "Carrello");
    }

    // Resumen del carrito en cabecera de catálogo
    if (count > 0) {
      $cartSummaryCount.text(
        count +
          " " +
          (count === 1 ? "prodotto selezionato" : "prodotti selezionati")
      );
      $cartSummaryTotal.text(formatters.formatEuroIT(total));
      $cartSummary.prop("hidden", false);
    } else {
      $cartSummary.prop("hidden", true);
    }

    // Botones de cada card
    $section.find("[data-cart-toggle]").each(function () {
      const $btn = $(this);
      const id = String($btn.attr("data-cart-toggle"));
      const inCart = cartIds.has(id);

      $btn
        .toggleClass("btn--selected", inCart)
        .toggleClass("btn--primary", !inCart)
        .attr("aria-pressed", inCart ? "true" : "false");
      $btn.find("[data-cart-icon-add]").prop("hidden", inCart);
      $btn.find("[data-cart-icon-check]").prop("hidden", !inCart);
      $btn
        .find("[data-cart-btn-label]")
        .text(inCart ? "Nel carrello" : "Aggiungi al carrello");
    });

    // Sincroniza el modal si está abierto
    const openDialogProductId = detailDialog.getCurrentProductId();
    if (openDialogProductId) {
      detailDialog.syncCartState(cartIds.has(openDialogProductId));
    }
  }

  function toggleCart(productId) {
    const id = String(productId);
    if (cartIds.has(id)) {
      cartIds.delete(id);
    } else {
      cartIds.add(id);
    }
    updateCartUI();
  }

  function resetFilters() {
    selectedCategory = "Tutti";
    searchQuery = "";
    syncSearchControls(null);
    syncCategoryPills();
    applyFilters();
  }

  // Eventos de búsqueda en vivo (sincronizados entre Header desktop, Header mobile y Catálogo)
  $searchInputs.on("input", function () {
    searchQuery = String($(this).val() || "");
    syncSearchControls(this);
    applyFilters();
  });

  $searchClearBtns.on("click", function () {
    const $input = $(this).siblings("[data-catalog-search]");
    searchQuery = "";
    syncSearchControls(null);
    applyFilters();
    if ($input.length) {
      $input.trigger("focus");
    }
  });

  // Eventos de filtrado por categoría
  $categoryPills.on("click", function () {
    const nextCat = $(this).attr("data-category-pill") || "Tutti";
    if (nextCat === selectedCategory) return;
    selectedCategory = nextCat;
    syncCategoryPills();
    applyFilters();
  });

  // Evento emitido desde links de navegación principal (Test, Formazione, Risorse)
  $(document).on("giunti:select-category", function (_event, category) {
    if (!category) return;
    selectedCategory = String(category);
    syncCategoryPills();
    applyFilters();
  });

  // Reimposta filtri (barra superior y estado vacío)
  $section.on("click", "[data-reset-filters]", function () {
    resetFilters();
  });

  // Agregar / quitar del carrito en cards
  $section.on("click", "[data-cart-toggle]", function () {
    const id = $(this).attr("data-cart-toggle");
    if (id) {
      toggleCart(id);
    }
  });

  // Abrir modal "Scopri di più"
  $section.on("click", "[data-detail-open]", function () {
    const id = String($(this).attr("data-detail-open") || "");
    const product = productsById.get(id);
    if (product) {
      detailDialog.open(product, cartIds.has(id));
    }
  });

  // Fallback elegante si alguna imagen externa falla
  $section.find("[data-product-img]").each(function () {
    const $img = $(this);
    const showFallback = function () {
      $img.prop("hidden", true);
      $img.siblings("[data-product-fallback]").prop("hidden", false);
    };
    $img.on("error", showFallback);
    if (this.complete && this.naturalWidth === 0) {
      showFallback();
    }
  });
};
