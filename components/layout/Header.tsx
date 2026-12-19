"use client";

import { useEffect, useRef, useState } from "react";
import { BRAND_NAME, HEADER_CTA } from "@/data/navbar";
import Navbar from "@/components/layout/Navbar";
import BrandLogo from "@/components/ui/BrandLogo";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { IoClose, IoMenu, IoPersonCircleOutline } from "react-icons/io5";
import { AiOutlineShoppingCart } from "react-icons/ai";
import { RiContactsFill } from "react-icons/ri";

const iconButtonClass =
  "inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-foreground/85 transition-colors hover:bg-background hover:text-primary dark:hover:bg-surface-muted dark:hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const topDropdownRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (
        topDropdownRef.current &&
        !topDropdownRef.current.contains(event.target as Node)
      ) {
        setMobileMenuOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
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

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header className={`sticky top-0 z-50 w-full ${isScrolled ? "shadow-sm transition delay-75 ease-in backdrop-blur-lg bg-surface/30 rounded-b-3xl" : "bg-surface"}`}>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex items-center justify-between gap-4 py-4">
          <div className="flex items-center gap-9 lg:gap-12">
            <a
              href="#inicio"
              aria-label={BRAND_NAME.full}
              className="rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <BrandLogo />
            </a>
          </div>
          <Navbar className="hidden lg:block" />

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={HEADER_CTA.href}
              className="hidden h-11 items-center justify-center rounded-4xl bg-background px-5 text-sm font-bold text-primary transition-colors hover:bg-surface-muted dark:bg-surface-muted dark:text-accent dark:hover:border-accent sm:inline-flex focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <RiContactsFill className="mx-2" />
              {HEADER_CTA.label}
            </a>

            <div className="flex items-center gap-1 sm:ml-1 sm:gap-1.5">
              <a
                href="#contacto"
                aria-label="Cuenta de usuario"
                className={iconButtonClass}
              >
                <IoPersonCircleOutline />
              </a>

              <a
                href="#contacto"
                aria-label="Carrito"
                className={iconButtonClass}
              >
                <AiOutlineShoppingCart />
              </a>
              <span
                aria-hidden="true"
                className="mx-0.5 hidden h-4 w-px bg-border sm:inline-block"
              />

              <ThemeToggle compact />
              <button
                type="button"
                aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className={`${iconButtonClass} lg:hidden`}
              >
                {mobileMenuOpen ? <IoClose /> : <IoMenu />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Panel de navegación móvil */}
      {mobileMenuOpen && (
        <div className="border-t border-border bg-surface px-5 py-4 lg:hidden">
          <Navbar mobile onNavigate={() => setMobileMenuOpen(false)} />
          <div className="mt-4 border-t border-border/60 pt-4">
            <a
              href={HEADER_CTA.href}
              onClick={() => setMobileMenuOpen(false)}
              className="flex h-11 w-full items-center justify-center rounded-4xl bg-background px-5 text-sm font-bold text-primary transition-colors hover:bg-surface-muted dark:border dark:border-border dark:bg-surface-muted dark:text-accent"
            >
              <RiContactsFill className="mx-2" />
              {HEADER_CTA.label}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
