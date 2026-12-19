import { ImageResponse } from "next/og";
import { SEO_CONFIG } from "@/data/seo";

export const alt = SEO_CONFIG.defaultTitle;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const CATEGORIES_BADGES = [
  "Clinica e Neuropsicologia",
  "Scuola ed Età evolutiva",
  "Lavoro e Organizzazioni",
  "Formazione",
];

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background:
            "linear-gradient(135deg, #0F2D52 0%, #1B4F8A 58%, #0E3A6A 100%)",
          color: "#EFF6FF",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Franja superior en color acento */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "10px",
            background: "#0EA5E9",
          }}
        />

        {/* Cabecera de marca */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "54px",
                height: "54px",
                borderRadius: "14px",
                background: "#0EA5E9",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "28px",
                fontWeight: 800,
                color: "#050B14",
              }}
            >
              GP
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: "26px",
                  fontWeight: 800,
                  letterSpacing: "-0.02em",
                  color: "#FFFFFF",
                }}
              >
                Giunti Psychometrics
              </span>
              <span
                style={{
                  fontSize: "16px",
                  color: "#BAE6FD",
                }}
              >
                Italia · Dal 1950
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 20px",
              borderRadius: "999px",
              background: "rgba(14, 165, 233, 0.2)",
              border: "1px solid rgba(14, 165, 233, 0.45)",
              fontSize: "18px",
              fontWeight: 600,
              color: "#E0F2FE",
            }}
          >
            Catalogo 2026
          </div>
        </div>

        {/* Titular principal */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            maxWidth: "920px",
            gap: "20px",
          }}
        >
          <div
            style={{
              fontSize: "62px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: "#FFFFFF",
            }}
          >
            Test psicologici e corsi di formazione
          </div>
          <div
            style={{
              fontSize: "26px",
              lineHeight: 1.4,
              color: "#DBEAFE",
            }}
          >
            Strumenti psicometrici validati e percorsi formativi per la pratica
            clinica, scolastica e organizzativa.
          </div>
        </div>

        {/* Pie con categorías */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
          {CATEGORIES_BADGES.map((label) => (
            <div
              key={label}
              style={{
                display: "flex",
                padding: "10px 20px",
                borderRadius: "999px",
                background: "rgba(239, 246, 255, 0.12)",
                border: "1px solid rgba(239, 246, 255, 0.25)",
                fontSize: "18px",
                fontWeight: 600,
                color: "#EFF6FF",
              }}
            >
              {label}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
