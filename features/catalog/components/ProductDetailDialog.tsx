"use client";

import {
  PiCalendarBlankBold,
  PiCheckBold,
  PiShoppingCartSimpleBold,
  PiUserCircleBold,
  PiUsersBold,
} from "react-icons/pi";
import Button from "@/components/ui/Button";
import Dialog from "@/components/ui/Dialog";
import type { Product } from "@/data/catalog";
import {
  formatEuroIT,
  formatItalianDate,
  getDiscountPercentage,
} from "@/features/catalog/utils/formatters";

export interface ProductDetailDialogProps {
  open: boolean;
  product: Product | null;
  inCart: boolean;
  onClose: () => void;
  onToggleCart: (product: Product) => void;
}

export default function ProductDetailDialog({
  open,
  product,
  inCart,
  onClose,
  onToggleCart,
}: ProductDetailDialogProps) {
  const isDialogOpen = open && product !== null;
  const discount = product
    ? getDiscountPercentage(product.originalPrice, product.discountedPrice)
    : 0;

  return (
    <Dialog
      open={isDialogOpen}
      onClose={onClose}
      size="md"
      closeLabel="Chiudi scheda prodotto"
      headerMeta={
        product && (
          <>
            <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary dark:bg-primary/30 dark:text-accent">
              {product.format}
            </span>
            <span className="text-xs font-semibold text-muted">
              {product.category}
            </span>
          </>
        )
      }
      title={product?.name}
      description={product?.description}
      footer={
        product && (
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium tabular-nums text-muted line-through">
                  {formatEuroIT(product.originalPrice)}
                </span>
                {discount > 0 && (
                  <span className="rounded-full bg-accent/15 px-2 py-0.5 text-xs font-bold tabular-nums text-primary dark:bg-accent/25 dark:text-accent">
                    -{discount}%
                  </span>
                )}
              </div>
              <p className="text-2xl font-extrabold tabular-nums text-primary dark:text-foreground">
                {formatEuroIT(product.discountedPrice)}
              </p>
            </div>

            <Button
              variant={inCart ? "selected" : "primary"}
              size="md"
              onClick={() => onToggleCart(product)}
              icon={
                inCart ? (
                  <PiCheckBold className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <PiShoppingCartSimpleBold
                    className="h-4 w-4"
                    aria-hidden="true"
                  />
                )
              }
              text={inCart ? "Aggiunto al carrello" : "Aggiungi al carrello"}
              className="rounded-full px-6 font-bold"
            />
          </div>
        )
      }
    >
      {product && (
        <dl className="space-y-2.5 rounded-2xl border border-border/70 bg-background/80 p-4 text-sm dark:bg-surface-muted/50">
          <div className="flex items-center gap-2.5">
            <PiUserCircleBold
              aria-hidden="true"
              className="h-4.5 w-4.5 shrink-0 text-primary dark:text-accent"
            />
            <dt className="text-muted">
              {product.type === "test" ? "Autore:" : "Docente:"}
            </dt>
            <dd className="font-semibold text-foreground">
              {product.type === "test" ? product.author : product.instructor}
            </dd>
          </div>

          <div className="flex items-center gap-2.5">
            {product.type === "test" ? (
              <>
                <PiUsersBold
                  aria-hidden="true"
                  className="h-4.5 w-4.5 shrink-0 text-primary dark:text-accent"
                />
                <dt className="text-muted">Fascia d&apos;età:</dt>
                <dd className="font-semibold text-foreground">
                  {product.ageRange} anni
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
                  {formatItalianDate(product.startDate)}
                </dd>
              </>
            )}
          </div>
        </dl>
      )}
    </Dialog>
  );
}
