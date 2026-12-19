"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { RefObject } from "react";

export interface UseCarouselOptions {
  itemCount: number;
  resetKey?: string;
}

export interface UseCarouselReturn {
  trackRef: RefObject<HTMLDivElement | null>;
  activeIndex: number;
  canPrev: boolean;
  canNext: boolean;
  scrollToIndex: (index: number) => void;
  scrollPrev: () => void;
  scrollNext: () => void;
}

/**
 * Hook reutilizable para controlar un carrusel horizontal con CSS scroll-snap:
 * rastrea el slide activo durante el gesto táctil/scroll y expone navegación programática.
 */
export function useCarousel({
  itemCount,
  resetKey = "",
}: UseCarouselOptions): UseCarouselReturn {
  const trackRef = useRef<HTMLDivElement>(null);
  const [scrollState, setScrollState] = useState({
    key: resetKey,
    index: 0,
  });

  // Cuando cambia el conjunto filtrado (resetKey), el índice activo vuelve a 0 sin setState en effect
  const activeIndex =
    scrollState.key === resetKey
      ? Math.min(scrollState.index, Math.max(0, itemCount - 1))
      : 0;

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({ left: 0, behavior: "auto" });
  }, [resetKey]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let rafId = 0;

    const updateActiveSlide = () => {
      const slides = track.querySelectorAll<HTMLElement>("[data-carousel-slide]");
      if (slides.length === 0) return;

      const trackPaddingLeft = parseFloat(
        window.getComputedStyle(track).paddingLeft || "0"
      );
      const trackSnapOrigin = track.getBoundingClientRect().left + trackPaddingLeft;
      let closestIndex = 0;
      let minDistance = Number.POSITIVE_INFINITY;

      slides.forEach((slide, index) => {
        const distance = Math.abs(
          slide.getBoundingClientRect().left - trackSnapOrigin
        );
        if (distance < minDistance) {
          minDistance = distance;
          closestIndex = index;
        }
      });

      setScrollState((prev) =>
        prev.key === resetKey && prev.index === closestIndex
          ? prev
          : { key: resetKey, index: closestIndex }
      );
    };

    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateActiveSlide);
    };

    track.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      track.removeEventListener("scroll", handleScroll);
    };
  }, [resetKey, itemCount]);

  const scrollToIndex = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track || itemCount === 0) return;

      const clamped = Math.max(0, Math.min(index, itemCount - 1));
      const slides = track.querySelectorAll<HTMLElement>("[data-carousel-slide]");
      const targetSlide = slides[clamped];
      if (!targetSlide) return;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const trackPaddingLeft = parseFloat(
        window.getComputedStyle(track).paddingLeft || "0"
      );

      track.scrollTo({
        left: Math.max(0, targetSlide.offsetLeft - trackPaddingLeft),
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    },
    [itemCount]
  );

  const scrollPrev = useCallback(() => {
    scrollToIndex(activeIndex - 1);
  }, [activeIndex, scrollToIndex]);

  const scrollNext = useCallback(() => {
    scrollToIndex(activeIndex + 1);
  }, [activeIndex, scrollToIndex]);

  return {
    trackRef,
    activeIndex,
    canPrev: activeIndex > 0,
    canNext: activeIndex < itemCount - 1,
    scrollToIndex,
    scrollPrev,
    scrollNext,
  };
}
