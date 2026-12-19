export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://catalogo.giuntipsy.it";

export const SEO_CONFIG = {
  siteName: "Giunti Psychometrics Italia",
  defaultTitle: "Giunti Psychometrics Italia | Test Psicologici e Formazione",
  titleTemplate: "%s | Giunti Psychometrics Italia",
  description:
    "Catalogo ufficiale simulato di test psicologici validati, strumenti psicometrici digitali e corsi di formazione per psicologi, neuropsicologi, scuole e dipartimenti HR.",
  shortDescription:
    "Test psicologici validati e corsi di formazione specialistica per professionisti in Italia.",
  locale: "it_IT",
  twitterHandle: "@giuntipsy",
  email: "info@giuntipsy.it",
  lastModified: "2026-12-19",
  keywords: [
    "Giunti Psychometrics",
    "test psicologici",
    "psicometria",
    "valutazione neuropsicologica",
    "corsi di formazione psicologia",
    "età evolutiva",
    "valutazione cognitiva",
    "assessment HR",
    "test clinici Italia",
  ],
} as const;
