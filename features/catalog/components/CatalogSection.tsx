"use client";

import { useMemo } from "react";
import { PiShoppingCartSimpleBold } from "react-icons/pi";
import {
  CATEGORIES,
  products as catalogProducts,
  type Category,
  type Product,
} from "@/data/catalog";
import CatalogFilters from "@/features/catalog/components/CatalogFilters";
import ProductDetailDialog from "@/features/catalog/components/ProductDetailDialog";
import ProductGrid from "@/features/catalog/components/ProductGrid";
import { useCatalog } from "@/features/catalog/context/CatalogProvider";
import {
  formatEuroIT,
  normalizeSearchText,
} from "@/features/catalog/utils/formatters";
import { useDialog } from "@/hooks/useDialog";

export default function CatalogSection() {
  const {
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    resetFilters,
    cartIds,
    toggleCart,
    cartCount,
    cartTotal,
  } = useCatalog();

  const detailDialog = useDialog<Product>();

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

  return (
    <section
      id="catalogo"
      aria-labelledby="catalogo-heading"
      className="bg-background py-16 sm:py-24"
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

          {cartCount > 0 && (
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
                  {cartCount}{" "}
                  {cartCount === 1
                    ? "prodotto selezionato"
                    : "prodotti selezionati"}
                </p>
                <p className="font-bold tabular-nums text-foreground">
                  {formatEuroIT(cartTotal)}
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
            onResetFilters={resetFilters}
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
            onToggleCart={toggleCart}
            onSelectDetail={detailDialog.open}
            onResetFilters={resetFilters}
            searchQuery={searchQuery}
          />
        </div>
      </div>

      {/* Modal basado en <dialog> nativo para "Scopri di più" */}
      <ProductDetailDialog
        open={detailDialog.isOpen}
        product={detailDialog.data}
        inCart={detailDialog.data ? cartIds.has(detailDialog.data.id) : false}
        onClose={detailDialog.close}
        onToggleCart={toggleCart}
      />
    </section>
  );
}
