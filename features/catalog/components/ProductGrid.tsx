"use client";

import { useMemo } from "react";
import {
  PiCaretLeftBold,
  PiCaretRightBold,
  PiMagnifyingGlassBold,
} from "react-icons/pi";
import Button from "@/components/ui/Button";
import type { Product } from "@/data/catalog";
import ProductCard from "@/features/catalog/components/ProductCard";
import { useCarousel } from "@/hooks/useCarousel";

export interface ProductGridProps {
  products: Product[];
  cartIds: ReadonlySet<string>;
  onToggleCart: (product: Product) => void;
  onSelectDetail: (product: Product) => void;
  onResetFilters: () => void;
  searchQuery?: string;
}

export default function ProductGrid({
  products,
  cartIds,
  onToggleCart,
  onSelectDetail,
  onResetFilters,
  searchQuery = "",
}: ProductGridProps) {
  const productsSignature = useMemo(
    () => products.map((product) => product.id).join(","),
    [products]
  );

  const {
    trackRef,
    activeIndex,
    canPrev,
    canNext,
    scrollToIndex,
    scrollPrev,
    scrollNext,
  } = useCarousel({
    itemCount: products.length,
    resetKey: productsSignature,
  });

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-surface px-6 py-16 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-background text-primary dark:bg-surface-muted dark:text-accent">
          <PiMagnifyingGlassBold className="h-6 w-6" aria-hidden="true" />
        </span>
        <h3 className="mt-4 text-lg font-bold text-foreground">
          Nessun prodotto trovato
        </h3>
        <p className="mt-1.5 max-w-md text-sm leading-relaxed text-muted">
          {searchQuery.trim()
            ? `Non ci sono test o corsi corrispondenti a "${searchQuery.trim()}" nella categoria selezionata.`
            : "Non ci sono prodotti disponibili per i filtri selezionati."}
        </p>
        <Button
          variant="primary"
          size="sm"
          onClick={onResetFilters}
          text="Mostra tutti i prodotti"
          className="mt-6 rounded-full px-5 font-bold"
        />
      </div>
    );
  }

  return (
    <div>
      {/* Controles del carrusel visibles únicamente en mobile (< md) */}
      {products.length > 1 && (
        <div className="mb-4 flex items-center justify-between md:hidden">
          <p
            aria-live="polite"
            className="text-xs font-semibold tabular-nums text-muted"
          >
            Prodotto{" "}
            <span className="text-foreground">{activeIndex + 1}</span> di{" "}
            <span className="text-foreground">{products.length}</span>
          </p>

          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              size="icon"
              onClick={scrollPrev}
              disabled={!canPrev}
              aria-label="Prodotto precedente"
              className="rounded-full"
            >
              <PiCaretLeftBold className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button
              variant="secondary"
              size="icon"
              onClick={scrollNext}
              disabled={!canNext}
              aria-label="Prodotto successivo"
              className="rounded-full"
            >
              <PiCaretRightBold className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      )}

      {/* Pista híbrida: carrusel táctil scroll-snap en mobile (< md) y grilla 2/3 col en md/lg */}
      <div
        ref={trackRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Catalogo prodotti"
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-3 sm:-mx-8 sm:scroll-px-8 sm:px-8 md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3 lg:gap-7"
      >
        {products.map((product, index) => (
          <div
            key={product.id}
            data-carousel-slide
            aria-label={`${index + 1} di ${products.length}`}
            className="w-[84%] shrink-0 snap-start sm:w-[68%] md:w-auto md:shrink"
          >
            <ProductCard
              product={product}
              inCart={cartIds.has(product.id)}
              onToggleCart={onToggleCart}
              onSelectDetail={onSelectDetail}
            />
          </div>
        ))}
      </div>

      {/* Indicadores táctiles (dots) en mobile (< md) */}
      {products.length > 1 && (
        <div
          role="tablist"
          aria-label="Seleziona prodotto nel carosello"
          className="mt-3 flex items-center justify-center gap-0.5 md:hidden"
        >
          {products.map((product, index) => {
            const isActive = index === activeIndex;
            return (
              <Button
                key={product.id}
                role="tab"
                aria-selected={isActive}
                aria-label={`Vai a ${product.name}`}
                variant="ghost"
                size="inline"
                onClick={() => scrollToIndex(index)}
                className="rounded-full p-1.5 hover:bg-transparent dark:hover:bg-transparent"
              >
                <span
                  aria-hidden="true"
                  className={`block h-2 rounded-full transition-all ${
                    isActive
                      ? "w-6 bg-primary dark:bg-accent"
                      : "w-2 bg-border"
                  }`}
                />
              </Button>
            );
          })}
        </div>
      )}
    </div>
  );
}
