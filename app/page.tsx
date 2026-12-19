import Header from "@/components/layout/Header";
import Hero from "@/components/layout/Hero";
import Footer from "@/components/layout/Footer";
import { products } from "@/data/catalog";
import { SEO_CONFIG, SITE_URL } from "@/data/seo";
import { CatalogProvider, CatalogSection } from "@/features/catalog";
import { FormSection } from "@/features/contact";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SEO_CONFIG.siteName,
      url: SITE_URL,
      email: SEO_CONFIG.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Via Fra' Paolo Sarpi 7/A",
        addressLocality: "Firenze",
        postalCode: "50136",
        addressCountry: "IT",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SEO_CONFIG.siteName,
      inLanguage: "it-IT",
      description: SEO_CONFIG.description,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "ItemList",
      "@id": `${SITE_URL}/#catalogo`,
      name: "Catalogo Test Psicologici e Corsi di Formazione",
      numberOfItems: products.length,
      itemListElement: products.map((product, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item:
          product.type === "course"
            ? {
                "@type": "Course",
                name: product.name,
                description: product.description,
                image: product.image.src,
                provider: { "@id": `${SITE_URL}/#organization` },
                offers: {
                  "@type": "Offer",
                  priceCurrency: "EUR",
                  price: product.discountedPrice.toFixed(2),
                  availability: "https://schema.org/InStock",
                },
              }
            : {
                "@type": "Product",
                name: product.name,
                description: product.description,
                category: product.category,
                image: product.image.src,
                brand: { "@id": `${SITE_URL}/#organization` },
                offers: {
                  "@type": "Offer",
                  priceCurrency: "EUR",
                  price: product.discountedPrice.toFixed(2),
                  availability: "https://schema.org/InStock",
                },
              },
      })),
    },
  ],
};

export default function Home() {
  return (
    <CatalogProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <div className="flex min-h-screen flex-col bg-background text-foreground">
        <Header />

        <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
          <Hero />
          <CatalogSection />
          <FormSection />
        </main>

        <Footer />
      </div>
    </CatalogProvider>
  );
}
