"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { MouseEvent, RefObject } from "react";

export interface UseDialogReturn<T = undefined> {
  isOpen: boolean;
  data: T | null;
  open: (payload?: T) => void;
  close: () => void;
  toggle: () => void;
}

/**
 * Hook de estado reutilizable para controlar cualquier Dialog/Modal,
 * con soporte opcional para pasar datos tipados al abrirlo.
 */
export function useDialog<T = undefined>(
  initialOpen = false
): UseDialogReturn<T> {
  const [isOpen, setIsOpen] = useState(initialOpen);
  const [data, setData] = useState<T | null>(null);

  const open = useCallback((payload?: T) => {
    if (payload !== undefined) {
      setData(payload);
    }
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    setData(null);
  }, []);

  const toggle = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  return { isOpen, data, open, close, toggle };
}

export interface UseNativeDialogOptions {
  open: boolean;
  onClose: () => void;
  closeOnBackdropClick?: boolean;
}

export interface UseNativeDialogReturn {
  dialogRef: RefObject<HTMLDialogElement | null>;
  handleCancel: (event: React.SyntheticEvent<HTMLDialogElement>) => void;
  handleBackdropClick: (event: MouseEvent<HTMLDialogElement>) => void;
}

/**
 * Hook de ciclo de vida para sincronizar un elemento nativo HTML <dialog>
 * con el estado de React (showModal/close, tecla Escape, clic en backdrop y bloqueo de scroll).
 */
export function useNativeDialog({
  open,
  onClose,
  closeOnBackdropClick = true,
}: UseNativeDialogOptions): UseNativeDialogReturn {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (!dialog.open) {
        dialog.showModal();
      }
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";

      return () => {
        document.body.style.overflow = previousOverflow;
        if (dialog.open) {
          dialog.close();
        }
      };
    }

    if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handleCancel = useCallback(
    (event: React.SyntheticEvent<HTMLDialogElement>) => {
      event.preventDefault();
      onClose();
    },
    [onClose]
  );

  const handleBackdropClick = useCallback(
    (event: MouseEvent<HTMLDialogElement>) => {
      if (!closeOnBackdropClick) return;
      if (event.target === dialogRef.current) {
        onClose();
      }
    },
    [closeOnBackdropClick, onClose]
  );

  return {
    dialogRef,
    handleCancel,
    handleBackdropClick,
  };
}
