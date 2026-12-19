"use client";

import { useId } from "react";
import { IoCloseCircle, IoSearchOutline } from "react-icons/io5";
import { HiOutlineAdjustmentsHorizontal } from "react-icons/hi2";
import Button from "@/components/ui/Button";
import type { Category } from "@/data/catalog";

export type FilterCategory = "Tutti" | Category;

export interface CatalogFiltersProps {
  categories: readonly Category[];
  selectedCategory: FilterCategory;
  onSelectCategory: (category: FilterCategory) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onResetFilters: () => void;
  totalCount: number;
  filteredCount: number;
  countsByCategory: Record<Category, number>;
}

export default function CatalogFilters({
  categories,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  onResetFilters,
  totalCount,
  filteredCount,
  countsByCategory,
}: CatalogFiltersProps) {
  const searchInputId = useId();
  const hasActiveFilters =
    selectedCategory !== "Tutti" || searchQuery.trim().length > 0;

  return (
    <div className="space-y-5">
      {/* Barra superior: Buscador por nombre + contador vivo */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="search" className="relative w-full lg:max-w-md">
          <label htmlFor={searchInputId} className="sr-only">
            Cerca prodotti per nome
          </label>
          <IoSearchOutline
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted"
          />
          <input
            id={searchInputId}
            type="search"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Cerca test o corso per nome..."
            autoComplete="off"
            className="h-12 w-full rounded-full border border-border bg-surface pl-11 pr-11 text-sm text-foreground shadow-xs transition-colors placeholder:text-muted/80 hover:border-accent/60 focus:border-accent focus:outline-2 focus:outline-offset-0 focus:outline-accent/30"
          />
          {searchQuery.length > 0 && (
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={() => onSearchChange("")}
              aria-label="Cancella ricerca"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full text-muted hover:bg-transparent hover:text-foreground"
            >
              <IoCloseCircle className="h-5 w-5" aria-hidden="true" />
            </Button>
          )}
        </div>

        <div
          aria-live="polite"
          className="flex flex-wrap items-center justify-between gap-3 text-sm text-muted lg:justify-end"
        >
          <span className="inline-flex items-center gap-2">
            <HiOutlineAdjustmentsHorizontal
              aria-hidden="true"
              className="h-4 w-4 text-primary dark:text-accent"
            />
            <span>
              <strong className="font-semibold text-foreground tabular-nums">
                {filteredCount}
              </strong>{" "}
              {filteredCount === 1
                ? "prodotto disponibile"
                : "prodotti disponibili"}
            </span>
          </span>

          {hasActiveFilters && (
            <Button
              variant="link"
              size="inline"
              onClick={onResetFilters}
              text="Reimposta filtri"
            />
          )}
        </div>
      </div>

      {/* Pills de categorías con filtro "Tutti" */}
      <div
        role="group"
        aria-label="Filtra catalogo per categoria"
        className="flex flex-wrap items-center gap-2 sm:gap-2.5"
      >
        <Button
          variant={selectedCategory === "Tutti" ? "primary" : "secondary"}
          size="inline"
          aria-pressed={selectedCategory === "Tutti"}
          onClick={() => onSelectCategory("Tutti")}
          className={`rounded-full px-4 py-2 ${
            selectedCategory === "Tutti"
              ? "shadow-sm shadow-primary/20 dark:ring-1 dark:ring-accent/40"
              : ""
          }`}
        >
          <span>Tutti</span>
          <span
            className={`inline-flex min-w-6 items-center justify-center rounded-full px-1.5 py-0.5 text-xs font-bold tabular-nums ${
              selectedCategory === "Tutti"
                ? "bg-white/20 text-primary-foreground"
                : "bg-background text-muted dark:bg-surface-muted"
            }`}
          >
            {totalCount}
          </span>
        </Button>

        {categories.map((category) => {
          const isActive = selectedCategory === category;
          const count = countsByCategory[category] ?? 0;

          return (
            <Button
              key={category}
              variant={isActive ? "primary" : "secondary"}
              size="inline"
              aria-pressed={isActive}
              onClick={() => onSelectCategory(category)}
              className={`rounded-full px-4 py-2 ${
                isActive
                  ? "shadow-sm shadow-primary/20 dark:ring-1 dark:ring-accent/40"
                  : ""
              }`}
            >
              <span>{category}</span>
              <span
                className={`inline-flex min-w-6 items-center justify-center rounded-full px-1.5 py-0.5 text-xs font-bold tabular-nums ${
                  isActive
                    ? "bg-white/20 text-primary-foreground"
                    : "bg-background text-muted dark:bg-surface-muted"
                }`}
              >
                {count}
              </span>
            </Button>
          );
        })}
      </div>
    </div>
  );
}
