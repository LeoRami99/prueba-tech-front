"use client";

import { useId, type ReactNode } from "react";
import { IoClose } from "react-icons/io5";
import { useNativeDialog } from "@/hooks/useDialog";

export type DialogSize = "sm" | "md" | "lg" | "xl";

export interface DialogProps {
  open: boolean;
  onClose: () => void;
  title?: ReactNode;
  description?: ReactNode;
  headerMeta?: ReactNode;
  footer?: ReactNode;
  size?: DialogSize;
  closeLabel?: string;
  closeOnBackdropClick?: boolean;
  showCloseButton?: boolean;
  className?: string;
  children: ReactNode;
}

const SIZE_CLASSES: Record<DialogSize, string> = {
  sm: "max-w-md",
  md: "max-w-lg",
  lg: "max-w-2xl",
  xl: "max-w-3xl",
};

const Dialog = ({
  open,
  onClose,
  title,
  description,
  headerMeta,
  footer,
  size = "md",
  closeLabel = "Chiudi finestra",
  closeOnBackdropClick = true,
  showCloseButton = true,
  className = "",
  children,
}: DialogProps) => {
  const titleId = useId();
  const descriptionId = useId();
  const { dialogRef, handleCancel, handleBackdropClick } = useNativeDialog({
    open,
    onClose,
    closeOnBackdropClick,
  });

  return (
    <dialog
      ref={dialogRef}
      onCancel={handleCancel}
      onClick={handleBackdropClick}
      aria-labelledby={title ? titleId : undefined}
      aria-describedby={description ? descriptionId : undefined}
      className={[
        "m-auto w-[calc(100%-2rem)] max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-3xl border border-border bg-surface p-0 text-foreground shadow-2xl shadow-primary/15 dark:shadow-black/60",
        "backdrop:bg-black/55 backdrop:backdrop-blur-xs",
        SIZE_CLASSES[size],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {open && (
        <div className="relative p-6 sm:p-8">
          {showCloseButton && (
            <button
              type="button"
              onClick={onClose}
              aria-label={closeLabel}
              className="absolute right-5 top-5 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors hover:border-accent hover:text-primary dark:hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <IoClose className="h-5 w-5" aria-hidden="true" />
            </button>
          )}

          {(headerMeta || title || description) && (
            <header className={showCloseButton ? "pr-10" : ""}>
              {headerMeta && (
                <div className="flex flex-wrap items-center gap-2">
                  {headerMeta}
                </div>
              )}

              {title && (
                <h3
                  id={titleId}
                  className={`${
                    headerMeta ? "mt-3" : ""
                  } text-2xl font-bold leading-snug tracking-tight text-foreground`}
                >
                  {title}
                </h3>
              )}

              {description && (
                <p
                  id={descriptionId}
                  className="mt-3 text-sm leading-relaxed text-muted sm:text-base"
                >
                  {description}
                </p>
              )}
            </header>
          )}

          <div className={title || description || headerMeta ? "mt-5" : ""}>
            {children}
          </div>

          {footer && (
            <footer className="mt-6 border-t border-border pt-5">{footer}</footer>
          )}
        </div>
      )}
    </dialog>
  );
};

export default Dialog;
