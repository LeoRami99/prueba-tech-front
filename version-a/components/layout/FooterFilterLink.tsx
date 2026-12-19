"use client";

import type { FilterCategory } from "@/features/catalog/components/CatalogFilters";
import { useCatalog } from "@/features/catalog/context/CatalogProvider";

export interface FooterFilterLinkProps {
  href: string;
  label: string;
  categoryFilter: FilterCategory;
  className?: string;
}

export default function FooterFilterLink({
  href,
  label,
  categoryFilter,
  className = "",
}: FooterFilterLinkProps) {
  const { setSelectedCategory } = useCatalog();

  return (
    <a
      href={href}
      onClick={() => setSelectedCategory(categoryFilter)}
      className={className}
    >
      {label}
    </a>
  );
}
