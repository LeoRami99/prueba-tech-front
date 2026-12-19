import { getButtonClasses } from "@/components/ui/Button";
import HeroVisual from "@/components/ui/HeroVisual";
import { GrCatalog } from "react-icons/gr";

const Hero = () => {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-linear-to-b from-white via-sky-50/50 to-background py-10 sm:py-16 lg:py-22 dark:bg-surface dark:bg-none"
    >

      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 md:gap-12 lg:grid-cols-12 lg:gap-10 lg:px-8 xl:gap-12">
        {/* Columna de texto: centrada ópticamente en tablet, alineada a la izquierda en desktop */}
        <div className="mx-auto flex w-full max-w-xl flex-col items-start lg:col-span-6 lg:mx-0 lg:max-w-none">
          <h1 className="max-w-xl text-pretty text-[2rem] font-black leading-[1.14] tracking-tight text-primary sm:text-4xl md:text-5xl lg:text-[2.75rem] xl:text-5xl dark:text-foreground">
            Test psicologici e corsi di formazione
          </h1>

          <p className="mt-4 max-w-[54ch] text-pretty text-[15px] leading-relaxed text-muted sm:mt-6 sm:text-lg">
            Disponibile la nuova edizione del questionario per la valutazione
            clinica della personalità e della psicopatologia negli adulti
          </p>

          <div className="mt-7 flex w-full flex-col gap-3 sm:mt-9 sm:w-auto sm:flex-row">
            <a
              href="#catalogo"
              className={getButtonClasses({
                variant: "primary",
                size: "lg",
                className: "w-full rounded-4xl sm:w-auto",
              })}
            >
              <span className="inline-flex shrink-0">
                <GrCatalog aria-hidden="true" />
              </span>
              <span>Esplora il catalogo</span>
            </a>
          </div>

          <div className="mt-8 grid w-full grid-cols-3 gap-2.5 border-t border-slate-200 pt-5 sm:mt-10 sm:gap-6 sm:pt-6 dark:border-white/10">
            <div className="min-w-0">
              <p className="text-xl font-bold tabular-nums text-primary sm:text-3xl dark:text-accent">
                50+
              </p>
              <p className="mt-0.5 text-xs leading-snug text-muted sm:mt-1 sm:text-sm">
                Test psicologici
              </p>
            </div>
            <div className="min-w-0">
              <p className="text-xl font-bold tabular-nums text-primary sm:text-3xl dark:text-accent">
                30+
              </p>
              <p className="mt-0.5 text-xs leading-snug text-muted sm:mt-1 sm:text-sm">
                Corsi di formazione
              </p>
            </div>
            <div className="min-w-0">
              <p className="text-xl font-bold tabular-nums text-primary sm:text-3xl dark:text-accent">
                2.000+
              </p>
              <p className="mt-0.5 text-xs leading-snug text-muted sm:mt-1 sm:text-sm">
                Professionisti formati
              </p>
            </div>
          </div>
        </div>

        {/* Columna visual */}
        <div className="w-full lg:col-span-6">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
};

export default Hero;
