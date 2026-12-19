"use client";

import { useId } from "react";
import { IoCloseCircle, IoSearchOutline } from "react-icons/io5";
import { HiOutlineAdjustmentsHorizontal } from "react-icons/hi2";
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
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Cancella ricerca"
              className="absolute right-3.5 top-1/2 -translate-y-1/2 cursor-pointer rounded-full p-0.5 text-muted transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-accent"
            >
              <IoCloseCircle className="h-5 w-5" aria-hidden="true" />
            </button>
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
            <button
              type="button"
              onClick={onResetFilters}
              className="cursor-pointer text-sm font-semibold text-primary underline decoration-accent/70 underline-offset-4 transition-colors hover:text-primary-hover dark:text-accent dark:hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Reimposta filtri
            </button>
          )}
        </div>
      </div>

      {/* Pills de categorías con filtro "Tutti" */}
      <div
        role="group"
        aria-label="Filtra catalogo per categoria"
        className="flex flex-wrap items-center gap-2 sm:gap-2.5"
      >
        <button
          type="button"
          aria-pressed={selectedCategory === "Tutti"}
          onClick={() => onSelectCategory("Tutti")}
          className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
            selectedCategory === "Tutti"
              ? "bg-primary text-primary-foreground shadow-sm shadow-primary/20 dark:ring-1 dark:ring-accent/40"
              : "border border-border bg-surface text-foreground hover:border-accent hover:bg-surface-muted"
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
        </button>

        {categories.map((category) => {
          const isActive = selectedCategory === category;
          const count = countsByCategory[category] ?? 0;

          return (
            <button
              key={category}
              type="button"
              aria-pressed={isActive}
              onClick={() => onSelectCategory(category)}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                isActive
                  ? "bg-primary text-primary-foreground shadow-sm shadow-primary/20 dark:ring-1 dark:ring-accent/40"
                  : "border border-border bg-surface text-foreground hover:border-accent hover:bg-surface-muted"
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
            </button>
          );
        })}
      </div>
    </div>
  );
}
