"use client";

import { useState } from "react";
import Image from "next/image";
import {
  PiBookOpenTextBold,
  PiCalendarBlankBold,
  PiCheckBold,
  PiLaptopBold,
  PiMapPinLineBold,
  PiShoppingCartSimpleBold,
  PiUserCircleBold,
  PiUsersBold,
  PiVideoCameraBold,
} from "react-icons/pi";
import type { Product, ProductFormat } from "@/data/catalog";
import {
  formatEuroIT,
  formatItalianDate,
  getDiscountPercentage,
} from "@/features/catalog/utils/formatters";

export interface ProductCardProps {
  product: Product;
  inCart?: boolean;
  onToggleCart?: (product: Product) => void;
  onSelectDetail?: (product: Product) => void;
}

const FORMAT_CONFIG: Record<
  ProductFormat,
  {
    icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
    badgeClass: string;
    iconClass: string;
  }
> = {
  Cartaceo: {
    icon: PiBookOpenTextBold,
    badgeClass:
      "border-primary/25 bg-white/95 text-foreground dark:border-sky-400/30 dark:bg-surface/92 dark:text-foreground",
    iconClass: "text-primary dark:text-sky-300",
  },
  Digitale: {
    icon: PiLaptopBold,
    badgeClass:
      "border-accent/40 bg-white/95 text-foreground dark:border-accent/45 dark:bg-surface/92 dark:text-foreground",
    iconClass: "text-accent",
  },
  "Corso online": {
    icon: PiVideoCameraBold,
    badgeClass:
      "border-sky-500/35 bg-white/95 text-foreground dark:border-sky-400/40 dark:bg-surface/92 dark:text-foreground",
    iconClass: "text-sky-600 dark:text-sky-300",
  },
  "In presenza": {
    icon: PiMapPinLineBold,
    badgeClass:
      "border-teal-600/30 bg-white/95 text-foreground dark:border-teal-400/35 dark:bg-surface/92 dark:text-foreground",
    iconClass: "text-teal-700 dark:text-teal-300",
  },
};

export default function ProductCard({
  product,
  inCart = false,
  onToggleCart,
  onSelectDetail,
}: ProductCardProps) {
  const [imageError, setImageError] = useState(false);
  const formatStyle = FORMAT_CONFIG[product.format];
  const FormatIcon = formatStyle.icon;
  const discountPercent = getDiscountPercentage(
    product.originalPrice,
    product.discountedPrice,
  );

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-200 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-primary/10 dark:hover:shadow-black/50">
      {/* Cabecera visual con imagen, badge de formato y porcentaje de descuento */}
      <div className="relative aspect-16/10 w-full overflow-hidden bg-surface-muted">
        {!imageError ? (
          <Image
            src={product.image.src}
            alt={product.image.alt}
            fill
            loading="eager"
            sizes="(min-width: 1024px) 360px, (min-width: 768px) 50vw, 100vw"
            onError={() => setImageError(true)}
            className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
          />
        ) : (
          <div
            aria-hidden="true"
            className="flex h-full w-full flex-col items-center justify-center gap-2 bg-linear-to-br from-primary/15 via-accent/10 to-background p-6 text-center dark:from-primary/35 dark:via-surface-muted dark:to-surface"
          >
            <FormatIcon
              aria-hidden={true}
              className="h-9 w-9 text-primary dark:text-accent"
            />
            <span className="text-xs font-semibold text-muted">
              {product.category}
            </span>
          </div>
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-linear-to-b from-black/25 to-transparent"
        />

        {/* Badge de formato (Cartaceo | Digitale | Corso online | In presenza) */}
        <span
          className={`absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold shadow-xs backdrop-blur-md ${formatStyle.badgeClass}`}
        >
          <FormatIcon
            aria-hidden={true}
            className={`h-3.5 w-3.5 shrink-0 ${formatStyle.iconClass}`}
          />
          <span>{product.format}</span>
        </span>

        {/* Píldora de ahorro */}
        {discountPercent > 0 && (
          <span className="absolute right-3.5 top-3.5 inline-flex items-center rounded-full bg-primary px-2.5 py-1 text-xs font-bold tabular-nums text-primary-foreground shadow-xs ring-1 ring-white/20">
            -{discountPercent}%
          </span>
        )}
      </div>

      {/* Cuerpo de la card */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-xs font-semibold text-primary dark:text-accent">
          {product.category}
        </p>

        <h3 className="mt-1.5 line-clamp-2 text-lg font-bold leading-snug tracking-tight text-foreground transition-colors group-hover:text-primary dark:group-hover:text-accent">
          {product.name}
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
          {product.description}
        </p>

        {/* Metadatos clínicos / formativos */}
        <dl className="mt-4 space-y-2 py-2.5 text-xs sm:text-sm">
          <div className="flex items-center gap-2 text-muted">
            <PiUserCircleBold
              aria-hidden="true"
              className="h-4 w-4 shrink-0 text-primary dark:text-accent"
            />
            <dt className="sr-only">
              {product.type === "test" ? "Autore" : "Docente"}
            </dt>
            <dd className="truncate">
              <span className="text-muted">
                {product.type === "test" ? "Autore:" : "Docente:"}
              </span>{" "}
              <span className="font-medium text-foreground">
                {product.type === "test" ? product.author : product.instructor}
              </span>
            </dd>
          </div>

          <div className="flex items-center gap-2 text-muted">
            {product.type === "test" ? (
              <>
                <PiUsersBold
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-primary dark:text-accent"
                />
                <dt className="sr-only">Fascia d&apos;età di applicazione</dt>
                <dd>
                  <span>Età:</span>{" "}
                  <span className="font-medium text-foreground">
                    {product.ageRange} anni
                  </span>
                </dd>
              </>
            ) : (
              <>
                <PiCalendarBlankBold
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-primary dark:text-accent"
                />
                <dt className="sr-only">Data di inizio</dt>
                <dd>
                  <span>Inizio:</span>{" "}
                  <time
                    dateTime={product.startDate}
                    className="font-medium text-foreground"
                  >
                    {formatItalianDate(product.startDate)}
                  </time>
                </dd>
              </>
            )}
          </div>
        </dl>

        {/* Pie de card: jerarquía de precios en formato italiano + botón de acción */}
        <div className="mt-auto pt-5">
          <div className="flex items-end justify-between gap-3 border-t border-border/70 pt-4">
            <div className="flex flex-col">
              <span className="text-xs font-medium tabular-nums text-muted line-through decoration-muted/75">
                <span className="sr-only">Prezzo originale: </span>
                {formatEuroIT(product.originalPrice)}
              </span>
              <span className="text-xl font-extrabold tabular-nums tracking-tight text-primary dark:text-foreground">
                <span className="sr-only">Prezzo scontato: </span>
                {formatEuroIT(product.discountedPrice)}
              </span>
            </div>

            {product.type === "test" ? (
              <button
                type="button"
                onClick={() => onToggleCart?.(product)}
                aria-pressed={inCart}
                className={`inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full px-4 text-xs font-bold transition-all sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  inCart
                    ? "border border-accent bg-accent/15 text-primary dark:bg-accent/25 dark:text-foreground"
                    : "bg-primary text-primary-foreground hover:bg-primary-hover dark:border dark:border-accent/25"
                }`}
              >
                {inCart ? (
                  <>
                    <PiCheckBold
                      className="h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>Nel carrello</span>
                  </>
                ) : (
                  <>
                    <PiShoppingCartSimpleBold
                      className="h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>Aggiungi al carrello</span>
                  </>
                )}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onSelectDetail?.(product)}
                className="inline-flex h-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-primary/30 bg-background px-4 text-xs font-bold text-primary transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground sm:text-sm dark:border-accent/35 dark:bg-surface-muted dark:text-accent dark:hover:border-accent dark:hover:bg-accent dark:hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                Scopri di più
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
