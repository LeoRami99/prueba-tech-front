"use client";

import { useEffect, useId, useRef, useState } from "react";
import { BRAND_NAME, HEADER_AUTH_CTA } from "@/data/navbar";
import Navbar from "@/components/layout/Navbar";
import BrandLogo from "@/components/ui/BrandLogo";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { useCatalog } from "@/features/catalog/context/CatalogProvider";
import {
  IoClose,
  IoCloseCircle,
  IoMenu,
  IoPersonCircleOutline,
  IoSearchOutline,
} from "react-icons/io5";
import { AiOutlineShoppingCart } from "react-icons/ai";

const iconButtonClass =
  "relative inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-foreground/85 transition-colors hover:bg-background hover:text-primary dark:hover:bg-surface-muted dark:hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const desktopSearchId = useId();
  const mobileSearchId = useId();

  const { searchQuery, setSearchQuery, cartCount } = useCatalog();

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setMobileMenuOpen(false);
        setMobileSearchOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        setMobileSearchOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToCatalog = () => {
    const catalogElement = document.getElementById("catalogo");
    catalogElement?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSearchSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMobileSearchOpen(false);
    scrollToCatalog();
  };

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 w-full transition-all duration-150 ${
        isScrolled
          ? "rounded-b-3xl border-b border-border/60 bg-surface/85 shadow-sm backdrop-blur-lg"
          : "border-b border-border/40 bg-surface"
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3 py-3.5 lg:gap-5">
          {/* Logo */}
          <a
            href="#inicio"
            aria-label={BRAND_NAME.full}
            className="shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            <BrandLogo />
          </a>

          {/* Navegación principal desktop: Test, Formazione, Risorse, Contatti */}
          <Navbar className="hidden lg:block" />

          {/* Controles derechos: Buscador en vivo + Botón Accedi + Carrito + Tema */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            {/* Buscador de productos integrado en el Header (desktop) */}
            <form
              role="search"
              onSubmit={handleSearchSubmit}
              className="relative hidden lg:block"
            >
              <label htmlFor={desktopSearchId} className="sr-only">
                Cerca prodotti per nome
              </label>
              <IoSearchOutline
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
              />
              <input
                id={desktopSearchId}
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Cerca test o corsi..."
                autoComplete="off"
                className="h-10 w-44 rounded-full border border-border bg-background/80 pl-9 pr-8 text-xs font-medium text-foreground transition-all placeholder:text-muted/80 hover:border-accent/60 focus:w-56 focus:border-accent focus:bg-surface focus:outline-none focus:ring-2 focus:ring-accent/25 xl:w-52 xl:focus:w-64"
              />
              {searchQuery.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Cancella ricerca"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer rounded-full text-muted transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-accent"
                >
                  <IoCloseCircle className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </form>

            {/* Botón "Accedi" (solo visual, según especificación) */}
            <button
              type="button"
              aria-label="Accedi all'area riservata"
              className="hidden h-10 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-4xl border border-primary/20 bg-background px-4 text-sm font-bold text-primary transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground sm:inline-flex dark:border-border dark:bg-surface-muted dark:text-accent dark:hover:border-accent dark:hover:bg-accent dark:hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <IoPersonCircleOutline className="h-4.5 w-4.5" aria-hidden="true" />
              <span>{HEADER_AUTH_CTA.label}</span>
            </button>

            <div className="flex items-center gap-1">
              {/* Toggle buscador móvil/tablet */}
              <button
                type="button"
                aria-label={
                  mobileSearchOpen
                    ? "Chiudi ricerca prodotti"
                    : "Apri ricerca prodotti"
                }
                aria-expanded={mobileSearchOpen}
                onClick={() => {
                  setMobileSearchOpen((prev) => !prev);
                  setMobileMenuOpen(false);
                }}
                className={`${iconButtonClass} lg:hidden`}
              >
                <IoSearchOutline className="h-5 w-5" aria-hidden="true" />
              </button>

              {/* Carrito con contador sincronizado */}
              <a
                href="#catalogo"
                aria-label={
                  cartCount > 0
                    ? `Carrello (${cartCount} prodotti selezionati)`
                    : "Carrello"
                }
                className={iconButtonClass}
              >
                <AiOutlineShoppingCart className="h-5 w-5" aria-hidden="true" />
                {cartCount > 0 && (
                  <span
                    aria-hidden="true"
                    className="absolute -right-0.5 -top-0.5 inline-flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold tabular-nums text-accent-foreground ring-2 ring-surface"
                  >
                    {cartCount}
                  </span>
                )}
              </a>

              <span
                aria-hidden="true"
                className="mx-0.5 hidden h-4 w-px bg-border sm:inline-block"
              />

              <ThemeToggle compact />

              <button
                type="button"
                aria-label={mobileMenuOpen ? "Chiudi menu" : "Apri menu"}
                aria-expanded={mobileMenuOpen}
                onClick={() => {
                  setMobileMenuOpen((prev) => !prev);
                  setMobileSearchOpen(false);
                }}
                className={`${iconButtonClass} lg:hidden`}
              >
                {mobileMenuOpen ? (
                  <IoClose className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <IoMenu className="h-5 w-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Barra de búsqueda desplegable en móvil y tablet */}
        {mobileSearchOpen && (
          <div className="border-t border-border/60 py-3 lg:hidden">
            <form
              role="search"
              onSubmit={handleSearchSubmit}
              className="relative flex items-center gap-2"
            >
              <label htmlFor={mobileSearchId} className="sr-only">
                Cerca prodotti per nome
              </label>
              <div className="relative flex-1">
                <IoSearchOutline
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-muted"
                />
                <input
                  id={mobileSearchId}
                  type="search"
                  autoFocus
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Cerca test o corso per nome..."
                  autoComplete="off"
                  className="h-11 w-full rounded-full border border-border bg-background pl-10 pr-10 text-sm text-foreground placeholder:text-muted/80 focus:border-accent focus:bg-surface focus:outline-none focus:ring-2 focus:ring-accent/25"
                />
                {searchQuery.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Cancella ricerca"
                    className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-muted hover:text-foreground"
                  >
                    <IoCloseCircle className="h-4.5 w-4.5" aria-hidden="true" />
                  </button>
                )}
              </div>
              <button
                type="submit"
                className="h-11 shrink-0 cursor-pointer rounded-full bg-primary px-4 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                Cerca
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Panel de navegación móvil */}
      {mobileMenuOpen && (
        <div className="border-t border-border bg-surface px-5 py-4 lg:hidden">
          <Navbar mobile onNavigate={() => setMobileMenuOpen(false)} />
          <div className="mt-4 border-t border-border/60 pt-4">
            <button
              type="button"
              aria-label="Accedi all'area riservata"
              onClick={() => setMobileMenuOpen(false)}
              className="flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-4xl border border-primary/20 bg-background px-5 text-sm font-bold text-primary transition-colors hover:bg-surface-muted dark:border-border dark:bg-surface-muted dark:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <IoPersonCircleOutline className="h-5 w-5" aria-hidden="true" />
              <span>{HEADER_AUTH_CTA.label}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
