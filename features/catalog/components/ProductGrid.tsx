import { PiMagnifyingGlassBold } from "react-icons/pi";
import type { Product } from "@/data/catalog";
import ProductCard from "@/features/catalog/components/ProductCard";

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
        <button
          type="button"
          onClick={onResetFilters}
          className="mt-6 inline-flex h-10 cursor-pointer items-center justify-center rounded-full bg-primary px-5 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Mostra tutti i prodotti
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          inCart={cartIds.has(product.id)}
          onToggleCart={onToggleCart}
          onSelectDetail={onSelectDetail}
        />
      ))}
    </div>
  );
}
