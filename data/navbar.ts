export type NavItem = {
  label: string;
  href?: string;
  submenu?: {
    label: string;
    href: string;
    description?: string;
  }[];
};

export type FooterGroup = {
  title: string;
  links: {
    label: string;
    href: string;
  }[];
};

export const BRAND_NAME = {
  line1: "Giunti",
  line2: "Psychometrics",
  full: "Giunti Psychometrics",
};

export const NAV_ITEMS: NavItem[] = [
  {
    label: "Test",
    href: "Test",
  },
  { label: "Formazione", href: "#formazione" },
  { label: "Risorse", href: "#risorse" },
];

export const HEADER_CTA = {
  label: "Contatti",
  href: "#contatti",
};

export const FOOTER_GROUPS: FooterGroup[] = [
  {
    title: "Catalogo",
    links: [
      { label: "Catalogo Test", href: "#bloques" },
      { label: "Libri & Manuali", href: "#bloques" },
      { label: "Formazione", href: "#estructura" },
    ],
  },
  {
    title: "Servizi",
    links: [
      { label: "Crediti Giunti Testing", href: "#contacto" },
      { label: "Corporate", href: "#estructura" },
      { label: "Aiuto", href: "#contacto" },
    ],
  },
  {
    title: "Legale",
    links: [
      { label: "Privacy", href: "#contacto" },
      { label: "Termini d'uso", href: "#contacto" },
    ],
  },
];
