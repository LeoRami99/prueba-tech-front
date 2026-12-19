"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { products as catalogProducts, type Product } from "@/data/catalog";
import type { FilterCategory } from "@/features/catalog/components/CatalogFilters";

interface CatalogContextValue {
  selectedCategory: FilterCategory;
  setSelectedCategory: (category: FilterCategory) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  resetFilters: () => void;
  cartIds: ReadonlySet<string>;
  toggleCart: (product: Product) => void;
  cartCount: number;
  cartTotal: number;
}

const CatalogContext = createContext<CatalogContextValue | null>(null);

export function CatalogProvider({ children }: { children: ReactNode }) {
  const [selectedCategory, setSelectedCategory] =
    useState<FilterCategory>("Tutti");
  const [searchQuery, setSearchQuery] = useState("");
  const [cartIds, setCartIds] = useState<Set<string>>(() => new Set());

  const resetFilters = useCallback(() => {
    setSelectedCategory("Tutti");
    setSearchQuery("");
  }, []);

  const toggleCart = useCallback((product: Product) => {
    setCartIds((prev) => {
      const next = new Set(prev);
      if (next.has(product.id)) {
        next.delete(product.id);
      } else {
        next.add(product.id);
      }
      return next;
    });
  }, []);

  const cartTotal = useMemo(() => {
    let total = 0;
    for (const item of catalogProducts) {
      if (cartIds.has(item.id)) {
        total += item.discountedPrice;
      }
    }
    return total;
  }, [cartIds]);

  const value = useMemo<CatalogContextValue>(
    () => ({
      selectedCategory,
      setSelectedCategory,
      searchQuery,
      setSearchQuery,
      resetFilters,
      cartIds,
      toggleCart,
      cartCount: cartIds.size,
      cartTotal,
    }),
    [
      selectedCategory,
      searchQuery,
      resetFilters,
      cartIds,
      toggleCart,
      cartTotal,
    ]
  );

  return (
    <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>
  );
}

export function useCatalog(): CatalogContextValue {
  const context = useContext(CatalogContext);
  if (!context) {
    throw new Error("useCatalog deve essere usato dentro CatalogProvider");
  }
  return context;
}
