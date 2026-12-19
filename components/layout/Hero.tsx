import Button from "@/components/ui/Button";
import HeroVisual from "@/components/ui/HeroVisual";
import { GrCatalog } from "react-icons/gr";

const Hero = () => {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-linear-to-b from-sky-100 via-sky-50/50 to-white py-14 sm:py-22 dark:bg-none dark:bg-surface"
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-size[14px_24px]" />
      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
        <div className="flex flex-col items-start lg:col-span-6">

          <h1 className="max-w-xl text-4xl font-black leading-[1.12] tracking-tight sm:text-5xl text-primary dark:from-accent dark:to-white">
            Test psicologici e corsi di formazione
          </h1>

          <p className="mt-6 max-w-[54ch] text-base leading-relaxed text-muted sm:text-lg text-pretty">
            Disponibile la nuova edizione del questionario per la valutazione clinica della personalità e della psicopatologia negli adulti          </p>

          <div className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Button
              variant="primary"
              size="lg"
              text="Esplora il catalogo"
              icon={<GrCatalog />}
              className="rounded-4xl"
            />
          </div>
          <div className="mt-10 grid w-full grid-cols-3 gap-4 border-t border-slate-200 pt-6 dark:border-white/10">
            <div>
              <p className="text-2xl font-bold text-primary dark:text-accent sm:text-3xl">50+</p>
              <p className="mt-1 text-sm text-muted">Test psicologici</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-primary dark:text-accent sm:text-3xl">30+</p>
              <p className="mt-1 text-sm text-muted">Corsi di formazione</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-primary dark:text-accent sm:text-3xl">2.000+</p>
              <p className="mt-1 text-sm text-muted">Professionisti formati</p>
            </div>
          </div>
        </div>
        <div className="lg:col-span-6">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
};

export default Hero;
