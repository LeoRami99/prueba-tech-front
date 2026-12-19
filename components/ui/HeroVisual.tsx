import Image from "next/image";
import { PiBookOpenTextFill, PiChartLineUpBold } from "react-icons/pi";
import girlBook from "@/public/images/girl-book.webp";

export default function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-md lg:mr-4 lg:max-w-110">
      {/* Halo de luz de marca detrás de la imagen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[90%] w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(14,165,233,0.30)_0%,rgba(27,79,138,0.14)_45%,transparent_70%)] blur-2xl motion-safe:animate-glow dark:bg-[radial-gradient(circle,rgba(14,165,233,0.40)_0%,rgba(27,79,138,0.22)_45%,transparent_70%)]"
      />

      {/* Marco decorativo desplazado */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 translate-x-4 translate-y-4 rounded-4xl border-2 border-dashed border-primary/20 dark:border-accent/25"
      />

      <div className="relative aspect-4/5 overflow-hidden rounded-4xl shadow-2xl shadow-primary/25 ring-1 ring-black/5 dark:shadow-black/50 dark:ring-white/10">
        <Image
          src={girlBook}
          alt="Una persona legge con attenzione un manuale seduta accanto alla finestra"
          fill
          placeholder="blur"
          loading="eager"
          fetchPriority="high"
          sizes="(min-width: 1024px) 440px, (min-width: 640px) 448px, 100vw"
          className="object-cover object-[50%_58%]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-t from-primary/35 via-transparent to-transparent"
        />
      </div>

      <div className="pointer-events-none absolute -left-3 top-8 z-10 flex items-center gap-2.5 rounded-2xl border border-white/60 bg-white/80 px-3.5 py-2.5 shadow-lg shadow-primary/15 backdrop-blur-md motion-safe:animate-float sm:-left-8 dark:border-white/10 dark:bg-surface/75">
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary text-primary-foreground">
          <PiBookOpenTextFill className="h-4.5 w-4.5" aria-hidden="true" />
        </span>
        <span className="flex flex-col leading-tight">
          <span className="text-[11px] font-medium uppercase tracking-wider text-muted">
            Nuova edizione
          </span>
          <span className="text-sm font-semibold text-foreground">
            Manuale di psicometria
          </span>
        </span>
      </div>

      <div className="pointer-events-none absolute -right-3 bottom-10 z-10 flex items-center gap-2.5 rounded-2xl border border-white/60 bg-white/80 px-3.5 py-2.5 shadow-lg shadow-primary/15 backdrop-blur-md motion-safe:animate-float-delayed sm:-right-8 dark:border-white/10 dark:bg-surface/75">
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-accent text-accent-foreground">
          <PiChartLineUpBold className="h-4.5 w-4.5" aria-hidden="true" />
        </span>
        <span className="flex flex-col leading-tight">
          <span className="text-sm font-semibold text-foreground">
            +120 test validati
          </span>
          <span className="text-[11px] font-medium text-muted">
            Norme aggiornate 2026
          </span>
        </span>
      </div>
    </div>
  );
}
