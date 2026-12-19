import Header from "@/components/layout/Header";
import Hero from "@/components/layout/Hero";
import Footer from "@/components/layout/Footer";
import { CatalogSection } from "@/features/catalog";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />

      <main className="flex-1">
        <Hero />
        <CatalogSection />
      </main>

      <Footer />
    </div>
  );
}
