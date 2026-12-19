"use client";

import { useEffect, useRef, useState } from "react";
import { NAV_ITEMS, type NavItem } from "@/data/navbar";
import { useCatalog } from "@/features/catalog/context/CatalogProvider";

type NavbarProps = {
  className?: string;
  mobile?: boolean;
  onNavigate?: () => void;
};

const Navbar = ({
  className = "",
  mobile = false,
  onNavigate,
}: NavbarProps) => {
  const [openLabel, setOpenLabel] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const { setSelectedCategory } = useCatalog();

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenLabel(null);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenLabel(null);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleItemClick = (item: NavItem) => {
    if (item.categoryFilter) {
      setSelectedCategory(item.categoryFilter);
    }
    setOpenLabel(null);
    onNavigate?.();
  };

  if (mobile) {
    return (
      <nav
        ref={navRef}
        aria-label="Navigazione principale mobile"
        className={className}
      >
        <ul className="flex flex-col divide-y divide-border/60">
          {NAV_ITEMS.map((item) => {
            const hasSubmenu = Boolean(item.submenu?.length);
            const isOpen = openLabel === item.label;

            if (hasSubmenu) {
              return (
                <li key={item.label} className="py-1.5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenLabel((prev) =>
                        prev === item.label ? null : item.label
                      )
                    }
                    className="flex w-full cursor-pointer items-center justify-between rounded-lg px-2 py-2.5 text-left text-[15px] font-medium text-foreground transition-colors hover:bg-background dark:hover:bg-surface-muted"
                  >
                    <span>{item.label}</span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 20 20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={`h-4 w-4 text-muted transition-transform duration-150 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    >
                      <path d="m5.5 7.75 4.5 4.5 4.5-4.5" />
                    </svg>
                  </button>

                  {isOpen && (
                    <ul className="mt-1 space-y-1 pb-2 pl-4">
                      {item.submenu?.map((sub) => (
                        <li key={sub.label}>
                          <a
                            href={sub.href}
                            onClick={() => handleItemClick(item)}
                            className="block rounded-md px-3 py-2 text-sm text-muted transition-colors hover:bg-background hover:text-foreground dark:hover:bg-surface-muted"
                          >
                            <span className="block font-medium text-foreground">
                              {sub.label}
                            </span>
                            {sub.description && (
                              <span className="mt-0.5 block text-xs text-muted">
                                {sub.description}
                              </span>
                            )}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            }

            return (
              <li key={item.label} className="py-1.5">
                <a
                  href={item.href}
                  onClick={() => handleItemClick(item)}
                  className="block rounded-lg px-2 py-2.5 text-[15px] font-medium text-foreground transition-colors hover:bg-background hover:text-primary dark:hover:bg-surface-muted dark:hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    );
  }

  return (
    <nav
      ref={navRef}
      aria-label="Navigazione principale"
      className={className}
    >
      <ul className="flex items-center gap-5 xl:gap-7">
        {NAV_ITEMS.map((item) => {
          const hasSubmenu = Boolean(item.submenu?.length);
          const isOpen = openLabel === item.label;

          return (
            <li
              key={item.label}
              className="relative"
              onMouseEnter={() => {
                if (hasSubmenu) setOpenLabel(item.label);
              }}
              onMouseLeave={() => {
                if (hasSubmenu) setOpenLabel(null);
              }}
            >
              {hasSubmenu ? (
                <>
                  <button
                    type="button"
                    aria-haspopup="true"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenLabel((prev) =>
                        prev === item.label ? null : item.label
                      )
                    }
                    className="inline-flex cursor-pointer items-center gap-1.5 py-2 text-sm font-semibold text-foreground/90 transition-colors hover:text-primary dark:hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent xl:text-[15px]"
                  >
                    <span>{item.label}</span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 20 20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={`h-4 w-4 text-muted transition-transform duration-150 ${
                        isOpen ? "rotate-180 text-primary dark:text-accent" : ""
                      }`}
                    >
                      <path d="m5.5 7.75 4.5 4.5 4.5-4.5" />
                    </svg>
                  </button>

                  {isOpen && (
                    <div className="absolute left-0 top-full z-50 pt-2">
                      <ul
                        role="menu"
                        className="w-68 rounded-xl border border-border bg-surface p-2 shadow-lg shadow-primary/10 dark:shadow-black/50"
                      >
                        {item.submenu?.map((sub) => (
                          <li key={sub.label} role="none">
                            <a
                              role="menuitem"
                              href={sub.href}
                              onClick={() => handleItemClick(item)}
                              className="block rounded-lg px-3.5 py-2.5 transition-colors hover:bg-background dark:hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-accent"
                            >
                              <span className="block text-sm font-semibold text-foreground">
                                {sub.label}
                              </span>
                              {sub.description && (
                                <span className="mt-0.5 block text-xs text-muted">
                                  {sub.description}
                                </span>
                              )}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </>
              ) : (
                <a
                  href={item.href}
                  onClick={() => handleItemClick(item)}
                  className="inline-flex items-center py-2 text-sm font-semibold text-foreground/90 transition-colors hover:text-primary dark:hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent xl:text-[15px]"
                >
                  {item.label}
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default Navbar;
