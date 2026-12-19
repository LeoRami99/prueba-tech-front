GiuntiApp.createCatalogCarousel = function createCatalogCarousel($grid) {
  const $track = $grid.find("[data-carousel-track]");
  const $bar = $grid.find("[data-carousel-bar]");
  const $currentNum = $grid.find("[data-carousel-current]");
  const $totalNum = $grid.find("[data-carousel-total]");
  const $prevBtn = $grid.find("[data-carousel-prev]");
  const $nextBtn = $grid.find("[data-carousel-next]");
  const $dotsWrap = $grid.find("[data-carousel-dots]");

  let activeIndex = 0;
  let rafId = 0;

  function getVisibleSlides() {
    return $track.find("[data-carousel-slide]").filter(function () {
      return !this.hidden;
    });
  }

  function syncControls($visibleSlides) {
    const count = $visibleSlides.length;
    const hideControls = count <= 1;

    $bar.prop("hidden", hideControls);
    $dotsWrap.prop("hidden", hideControls);

    if (count === 0) {
      activeIndex = 0;
      return;
    }

    activeIndex = Math.max(0, Math.min(activeIndex, count - 1));
    $currentNum.text(activeIndex + 1);
    $totalNum.text(count);
    $prevBtn.prop("disabled", activeIndex <= 0);
    $nextBtn.prop("disabled", activeIndex >= count - 1);

    $dotsWrap.find("[data-carousel-dot]").each(function (idx) {
      const isCurrent = idx === activeIndex;
      const $btn = $(this);
      $btn.attr("aria-selected", isCurrent ? "true" : "false");
      $btn
        .find(".product-grid__dot")
        .toggleClass("product-grid__dot--active", isCurrent);
    });
  }

  function rebuildDots($visibleSlides) {
    const count = $visibleSlides.length;
    $dotsWrap.empty();

    $visibleSlides.each(function (idx) {
      const $slide = $(this);
      const name = $slide.attr("data-product-name") || "prodotto";
      $slide.attr("aria-label", idx + 1 + " di " + count);

      const isCurrent = idx === activeIndex;
      const $btn = $("<button/>", {
        type: "button",
        role: "tab",
        "aria-selected": isCurrent ? "true" : "false",
        "aria-label": "Vai a " + name,
        "data-carousel-dot": idx,
        class: "product-grid__dot-btn",
      });

      const $dot = $("<span/>", {
        "aria-hidden": "true",
        class:
          "product-grid__dot" + (isCurrent ? " product-grid__dot--active" : ""),
      });

      $btn.append($dot);
      $dotsWrap.append($btn);
    });
  }

  function scrollToIndex(targetIndex) {
    const $visibleSlides = getVisibleSlides();
    const count = $visibleSlides.length;
    if (!$track.length || count === 0) return;

    const clamped = Math.max(0, Math.min(targetIndex, count - 1));
    const targetEl = $visibleSlides.get(clamped);
    if (!targetEl) return;

    const trackEl = $track.get(0);
    const paddingLeft =
      parseFloat(window.getComputedStyle(trackEl).paddingLeft || "0") || 0;
    const reduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    activeIndex = clamped;
    syncControls($visibleSlides);

    trackEl.scrollTo({
      left: Math.max(0, targetEl.offsetLeft - paddingLeft),
      behavior: reduced ? "auto" : "smooth",
    });
  }

  function handleTrackScroll() {
    const trackEl = $track.get(0);
    if (!trackEl) return;

    const $visibleSlides = getVisibleSlides();
    if (!$visibleSlides.length) return;

    const paddingLeft =
      parseFloat(window.getComputedStyle(trackEl).paddingLeft || "0") || 0;
    const snapOrigin = trackEl.getBoundingClientRect().left + paddingLeft;

    let closest = 0;
    let minDistance = Number.POSITIVE_INFINITY;

    $visibleSlides.each(function (idx) {
      const dist = Math.abs(this.getBoundingClientRect().left - snapOrigin);
      if (dist < minDistance) {
        minDistance = dist;
        closest = idx;
      }
    });

    if (closest !== activeIndex) {
      activeIndex = closest;
      syncControls($visibleSlides);
    }
  }

  $track.on("scroll", function () {
    window.cancelAnimationFrame(rafId);
    rafId = window.requestAnimationFrame(handleTrackScroll);
  });

  $prevBtn.on("click", function () {
    scrollToIndex(activeIndex - 1);
  });

  $nextBtn.on("click", function () {
    scrollToIndex(activeIndex + 1);
  });

  $dotsWrap.on("click", "[data-carousel-dot]", function () {
    const idx = Number($(this).attr("data-carousel-dot"));
    if (!Number.isNaN(idx)) {
      scrollToIndex(idx);
    }
  });

  return {
    refresh: function (resetScroll) {
      const $visibleSlides = getVisibleSlides();
      if (resetScroll) {
        activeIndex = 0;
        const trackEl = $track.get(0);
        if (trackEl && trackEl.scrollTo) {
          trackEl.scrollTo({ left: 0, behavior: "auto" });
        }
      }
      rebuildDots($visibleSlides);
      syncControls($visibleSlides);
    },
  };
};
