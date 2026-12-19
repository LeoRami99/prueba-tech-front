"use client";

import { useEffect, useMemo, useState } from "react";
import { IoClose } from "react-icons/io5";
import {
  PiCalendarBlankBold,
  PiCheckBold,
  PiShoppingCartSimpleBold,
  PiUserCircleBold,
  PiUsersBold,
} from "react-icons/pi";
import {
  CATEGORIES,
  products as catalogProducts,
  type Category,
  type Product,
} from "@/data/catalog";
import CatalogFilters, {
  type FilterCategory,
} from "@/features/catalog/components/CatalogFilters";
import ProductGrid from "@/features/catalog/components/ProductGrid";
import {
  formatEuroIT,
  formatItalianDate,
  getDiscountPercentage,
  normalizeSearchText,
} from "@/features/catalog/utils/formatters";

export default function CatalogSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<FilterCategory>("Tutti");
  const [searchQuery, setSearchQuery] = useState("");
  const [cartIds, setCartIds] = useState<Set<string>>(() => new Set());
  const [detailProduct, setDetailProduct] = useState<Product | null>(null);

  useEffect(() => {
    if (!detailProduct) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDetailProduct(null);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [detailProduct]);

  const normalizedQuery = useMemo(
    () => normalizeSearchText(searchQuery),
    [searchQuery]
  );

  // Productos que coinciden con la búsqueda por nombre (para contadores precisos por categoría)
  const searchMatchedProducts = useMemo(() => {
    if (!normalizedQuery) return catalogProducts;
    return catalogProducts.filter((product) =>
      normalizeSearchText(product.name).includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const countsByCategory = useMemo(() => {
    const initial: Record<Category, number> = {
      "Clinica e Neuropsicologia": 0,
      "Scuola ed Età evolutiva": 0,
      "Lavoro e Organizzazioni": 0,
      Formazione: 0,
    };

    for (const item of searchMatchedProducts) {
      initial[item.category] += 1;
    }
    return initial;
  }, [searchMatchedProducts]);

  const filteredProducts = useMemo(() => {
    if (selectedCategory === "Tutti") return searchMatchedProducts;
    return searchMatchedProducts.filter(
      (product) => product.category === selectedCategory
    );
  }, [searchMatchedProducts, selectedCategory]);

  const cartSummary = useMemo(() => {
    let total = 0;
    for (const item of catalogProducts) {
      if (cartIds.has(item.id)) {
        total += item.discountedPrice;
      }
    }
    return {
      count: cartIds.size,
      total,
    };
  }, [cartIds]);

  const handleToggleCart = (product: Product) => {
    setCartIds((prev) => {
      const next = new Set(prev);
      if (next.has(product.id)) {
        next.delete(product.id);
      } else {
        next.add(product.id);
      }
      return next;
    });
  };

  const handleResetFilters = () => {
    setSelectedCategory("Tutti");
    setSearchQuery("");
  };

  return (
    <section
      id="catalogo"
      aria-labelledby="catalogo-heading"
      className="bg-background py-16 sm:py-24 dark:bg-surface"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Encabezado editorial de la sección + resumen interactivo del carrito */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2
              id="catalogo-heading"
              className="text-3xl font-black tracking-tight text-foreground sm:text-4xl"
            >
              Catalogo Test e Formazione
            </h2>
            <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-muted">
              Strumenti psicometrici standardizzati e percorsi formativi
              accreditati per la valutazione clinica, scolastica e
              organizzativa.
            </p>
          </div>

          {cartSummary.count > 0 && (
            <div
              aria-live="polite"
              className="inline-flex items-center gap-3 self-start rounded-2xl border border-accent/40 bg-surface px-4 py-2.5 text-sm shadow-sm sm:self-auto"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <PiShoppingCartSimpleBold
                  className="h-4 w-4"
                  aria-hidden="true"
                />
              </span>
              <div className="leading-tight">
                <p className="text-xs font-medium text-muted">
                  {cartSummary.count}{" "}
                  {cartSummary.count === 1
                    ? "prodotto selezionato"
                    : "prodotti selezionati"}
                </p>
                <p className="font-bold tabular-nums text-foreground">
                  {formatEuroIT(cartSummary.total)}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Controles de filtrado por categoría y búsqueda por nombre */}
        <div className="mt-10">
          <CatalogFilters
            categories={CATEGORIES}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onResetFilters={handleResetFilters}
            totalCount={searchMatchedProducts.length}
            filteredCount={filteredProducts.length}
            countsByCategory={countsByCategory}
          />
        </div>

        {/* Grilla responsiva de productos (1 col mobile, 2 tablet, 3 desktop) */}
        <div className="mt-10">
          <ProductGrid
            products={filteredProducts}
            cartIds={cartIds}
            onToggleCart={handleToggleCart}
            onSelectDetail={setDetailProduct}
            onResetFilters={handleResetFilters}
            searchQuery={searchQuery}
          />
        </div>
      </div>

      {/* Modal accesible de detalle rápido para "Scopri di più" */}
      {detailProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-detail-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setDetailProduct(null);
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
        >
          <div className="relative w-full max-w-lg rounded-3xl border border-border bg-surface p-6 shadow-2xl sm:p-8">
            <button
              type="button"
              onClick={() => setDetailProduct(null)}
              aria-label="Chiudi scheda prodotto"
              className="absolute right-5 top-5 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors hover:border-accent hover:text-primary dark:hover:text-accent focus-visible:outline-2 focus-visible:outline-accent"
            >
              <IoClose className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="flex flex-wrap items-center gap-2 pr-10">
              <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary dark:bg-primary/30 dark:text-accent">
                {detailProduct.format}
              </span>
              <span className="text-xs font-semibold text-muted">
                {detailProduct.category}
              </span>
            </div>

            <h3
              id="product-detail-title"
              className="mt-3 text-2xl font-bold leading-snug tracking-tight text-foreground"
            >
              {detailProduct.name}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              {detailProduct.description}
            </p>

            <dl className="mt-5 space-y-2.5 rounded-2xl border border-border/70 bg-background/80 p-4 text-sm dark:bg-surface-muted/50">
              <div className="flex items-center gap-2.5">
                <PiUserCircleBold
                  aria-hidden="true"
                  className="h-4.5 w-4.5 shrink-0 text-primary dark:text-accent"
                />
                <dt className="text-muted">
                  {detailProduct.type === "test" ? "Autore:" : "Docente:"}
                </dt>
                <dd className="font-semibold text-foreground">
                  {detailProduct.type === "test"
                    ? detailProduct.author
                    : detailProduct.instructor}
                </dd>
              </div>

              <div className="flex items-center gap-2.5">
                {detailProduct.type === "test" ? (
                  <>
                    <PiUsersBold
                      aria-hidden="true"
                      className="h-4.5 w-4.5 shrink-0 text-primary dark:text-accent"
                    />
                    <dt className="text-muted">Fascia d&apos;età:</dt>
                    <dd className="font-semibold text-foreground">
                      {detailProduct.ageRange} anni
                    </dd>
                  </>
                ) : (
                  <>
                    <PiCalendarBlankBold
                      aria-hidden="true"
                      className="h-4.5 w-4.5 shrink-0 text-primary dark:text-accent"
                    />
                    <dt className="text-muted">Data di inizio:</dt>
                    <dd className="font-semibold text-foreground">
                      {formatItalianDate(detailProduct.startDate)}
                    </dd>
                  </>
                )}
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium tabular-nums text-muted line-through">
                    {formatEuroIT(detailProduct.originalPrice)}
                  </span>
                  <span className="rounded-full bg-accent/15 px-2 py-0.5 text-xs font-bold tabular-nums text-primary dark:bg-accent/25 dark:text-accent">
                    -
                    {getDiscountPercentage(
                      detailProduct.originalPrice,
                      detailProduct.discountedPrice
                    )}
                    %
                  </span>
                </div>
                <p className="text-2xl font-extrabold tabular-nums text-primary dark:text-foreground">
                  {formatEuroIT(detailProduct.discountedPrice)}
                </p>
              </div>

              <button
                type="button"
                onClick={() => handleToggleCart(detailProduct)}
                className={`inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full px-6 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  cartIds.has(detailProduct.id)
                    ? "border border-accent bg-accent/15 text-primary dark:bg-accent/25 dark:text-foreground"
                    : "bg-primary text-primary-foreground hover:bg-primary-hover"
                }`}
              >
                {cartIds.has(detailProduct.id) ? (
                  <>
                    <PiCheckBold className="h-4 w-4" aria-hidden="true" />
                    <span>Aggiunto al carrello</span>
                  </>
                ) : (
                  <>
                    <PiShoppingCartSimpleBold
                      className="h-4 w-4"
                      aria-hidden="true"
                    />
                    <span>Aggiungi al carrello</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
