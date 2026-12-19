import type { FilterCategory } from "@/features/catalog/components/CatalogFilters";

export type NavItem = {
  label: string;
  href: string;
  categoryFilter?: FilterCategory;
  submenu?: {
    label: string;
    href: string;
    description?: string;
  }[];
};

export type FooterLinkItem = {
  label: string;
  href: string;
  categoryFilter?: FilterCategory;
};

export type FooterGroup = {
  title: string;
  links: FooterLinkItem[];
};

export type SocialLink = {
  name: string;
  href: string;
  platform: "linkedin" | "youtube" | "instagram" | "facebook";
};

export const BRAND_NAME = {
  line1: "Giunti",
  line2: "Psychometrics",
  full: "Giunti Psychometrics",
};

export const NAV_ITEMS: NavItem[] = [
  {
    label: "Test",
    href: "#catalogo",
    categoryFilter: "Tutti",
  },
  {
    label: "Formazione",
    href: "#catalogo",
    categoryFilter: "Formazione",
  },
  {
    label: "Risorse",
    href: "#catalogo",
    categoryFilter: "Clinica e Neuropsicologia",
  },
  {
    label: "Contatti",
    href: "#contatti",
  },
];

export const HEADER_AUTH_CTA = {
  label: "Accedi",
};

export const FOOTER_GROUPS: FooterGroup[] = [
  {
    title: "Catalogo",
    links: [
      { label: "Tutti i prodotti", href: "#catalogo", categoryFilter: "Tutti" },
      {
        label: "Clinica e Neuropsicologia",
        href: "#catalogo",
        categoryFilter: "Clinica e Neuropsicologia",
      },
      {
        label: "Scuola ed Età evolutiva",
        href: "#catalogo",
        categoryFilter: "Scuola ed Età evolutiva",
      },
      {
        label: "Lavoro e Organizzazioni",
        href: "#catalogo",
        categoryFilter: "Lavoro e Organizzazioni",
      },
    ],
  },
  {
    title: "Formazione e Servizi",
    links: [
      {
        label: "Corsi di formazione",
        href: "#catalogo",
        categoryFilter: "Formazione",
      },
      { label: "Risorse per professionisti", href: "#inicio" },
      { label: "Richiedi informazioni", href: "#contatti" },
    ],
  },
  {
    title: "Informazioni",
    links: [
      { label: "Chi siamo", href: "#inicio" },
      { label: "Privacy Policy", href: "#contatti" },
      { label: "Termini e condizioni", href: "#contatti" },
    ],
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: "LinkedIn",
    href: "#contatti",
    platform: "linkedin",
  },
  {
    name: "YouTube",
    href: "#contatti",
    platform: "youtube",
  },
  {
    name: "Instagram",
    href: "#contatti",
    platform: "instagram",
  },
  {
    name: "Facebook",
    href: "#contatti",
    platform: "facebook",
  },
];
