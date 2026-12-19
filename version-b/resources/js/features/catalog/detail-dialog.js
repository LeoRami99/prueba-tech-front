GiuntiApp.createProductDetailDialog = function createProductDetailDialog(options) {
  const $dialog = $("[data-detail-dialog]");
  if (!$dialog.length) {
    return {
      open: function () {},
      close: function () {},
      syncCartState: function () {},
      getCurrentProductId: function () {
        return null;
      },
    };
  }

  const dialogEl = $dialog.get(0);
  const formatters = GiuntiApp.formatters;

  const $format = $dialog.find("[data-dialog-format]");
  const $category = $dialog.find("[data-dialog-category]");
  const $title = $dialog.find("[data-dialog-title]");
  const $description = $dialog.find("[data-dialog-description]");
  const $personLabel = $dialog.find("[data-dialog-person-label]");
  const $personValue = $dialog.find("[data-dialog-person-value]");
  const $iconAge = $dialog.find("[data-dialog-icon-age]");
  const $iconDate = $dialog.find("[data-dialog-icon-date]");
  const $secondaryLabel = $dialog.find("[data-dialog-secondary-label]");
  const $secondaryValue = $dialog.find("[data-dialog-secondary-value]");
  const $originalPrice = $dialog.find("[data-dialog-original-price]");
  const $discount = $dialog.find("[data-dialog-discount]");
  const $discountedPrice = $dialog.find("[data-dialog-discounted-price]");
  const $cartBtn = $dialog.find("[data-dialog-cart-btn]");
  const $cartIconAdd = $dialog.find("[data-dialog-cart-icon-add]");
  const $cartIconCheck = $dialog.find("[data-dialog-cart-icon-check]");
  const $cartLabel = $dialog.find("[data-dialog-cart-label]");

  let currentProduct = null;
  let previousBodyOverflow = "";

  function syncCartState(inCart) {
    const selected = Boolean(inCart);
    $cartBtn
      .toggleClass("btn--selected", selected)
      .toggleClass("btn--primary", !selected)
      .attr("aria-pressed", selected ? "true" : "false");
    $cartIconAdd.prop("hidden", selected);
    $cartIconCheck.prop("hidden", !selected);
    $cartLabel.text(selected ? "Aggiunto al carrello" : "Aggiungi al carrello");
  }

  function close() {
    if (dialogEl.open && typeof dialogEl.close === "function") {
      dialogEl.close();
    } else {
      $dialog.removeAttr("open");
    }
    document.body.style.overflow = previousBodyOverflow;
    currentProduct = null;
  }

  function open(product, inCart) {
    if (!product) return;
    currentProduct = product;

    const isTest = product.type === "test";
    const discountPct = formatters.getDiscountPercentage(
      product.originalPrice,
      product.discountedPrice
    );

    $format.text(product.format);
    $category.text(product.category);
    $title.text(product.name);
    $description.text(product.description);

    $personLabel.text(isTest ? "Autore:" : "Docente:");
    $personValue.text(isTest ? product.author : product.instructor);

    $iconAge.prop("hidden", !isTest);
    $iconDate.prop("hidden", isTest);
    $secondaryLabel.text(isTest ? "Fascia d'età:" : "Data di inizio:");
    $secondaryValue.text(
      isTest
        ? product.ageRange + " anni"
        : formatters.formatItalianDate(product.startDate)
    );

    $originalPrice.text(formatters.formatEuroIT(product.originalPrice));
    if (discountPct > 0) {
      $discount.text("-" + discountPct + "%").prop("hidden", false);
    } else {
      $discount.prop("hidden", true);
    }
    $discountedPrice.text(formatters.formatEuroIT(product.discountedPrice));

    syncCartState(inCart);

    previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    if (typeof dialogEl.showModal === "function") {
      if (!dialogEl.open) {
        dialogEl.showModal();
      }
    } else {
      $dialog.attr("open", "open");
    }
  }

  $dialog.on("click", "[data-dialog-close]", function () {
    close();
  });

  $cartBtn.on("click", function () {
    if (currentProduct && options && typeof options.onToggleCart === "function") {
      options.onToggleCart(currentProduct.id);
    }
  });

  dialogEl.addEventListener("cancel", function (event) {
    event.preventDefault();
    close();
  });

  $dialog.on("click", function (event) {
    if (event.target === dialogEl) {
      close();
    }
  });

  return {
    open: open,
    close: close,
    syncCartState: syncCartState,
    getCurrentProductId: function () {
      return currentProduct ? String(currentProduct.id) : null;
    },
  };
};
