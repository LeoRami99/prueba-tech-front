import Image from "next/image";
import { PiBookOpenTextFill, PiChartLineUpBold } from "react-icons/pi";
import girlBook from "@/public/images/girl-book.webp";

export default function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[350px] pr-2.5 pb-2.5 sm:max-w-md sm:pr-4 sm:pb-4 lg:mr-0 lg:ml-auto lg:max-w-[430px] xl:max-w-110">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[90%] w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(14,165,233,0.30)_0%,rgba(27,79,138,0.14)_45%,transparent_70%)] blur-2xl motion-safe:animate-glow dark:bg-[radial-gradient(circle,rgba(14,165,233,0.40)_0%,rgba(27,79,138,0.22)_45%,transparent_70%)]"
      />
      <div className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-3xl border-2 border-dashed border-primary/20 sm:translate-x-4 sm:translate-y-4 sm:rounded-4xl dark:border-accent/25"
        />
        <div className="relative aspect-4/5 overflow-hidden rounded-3xl shadow-2xl shadow-primary/25 ring-1 ring-black/5 sm:rounded-4xl dark:shadow-black/50 dark:ring-white/10">
          <Image
            src={girlBook}
            alt="Una persona legge con attenzione un manuale seduta accanto alla finestra"
            fill
            placeholder="blur"
            loading="eager"
            fetchPriority="high"
            sizes="(min-width: 1280px) 440px, (min-width: 1024px) 414px, (min-width: 640px) 432px, 340px"
            className="object-cover object-[50%_58%]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-linear-to-t from-primary/35 via-transparent to-transparent"
          />
        </div>

        {/* Tarjeta flotante superior izquierda: compacta e interna en mobile, flotante en sm/xl sin chocar en lg */}
        <div className="pointer-events-none absolute left-2.5 top-3.5 z-10 flex max-w-[calc(100%-1.25rem)] items-center gap-2 rounded-xl border border-white/60 bg-white/85 px-2.5 py-2 shadow-lg shadow-primary/15 backdrop-blur-md motion-safe:animate-float sm:-left-5 sm:top-7 sm:gap-2.5 sm:rounded-2xl sm:px-3.5 sm:py-2.5 lg:-left-3 xl:-left-7 dark:border-white/10 dark:bg-surface/80">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground sm:h-8 sm:w-8 sm:rounded-xl">
            <PiBookOpenTextFill
              className="h-4 w-4 sm:h-4.5 sm:w-4.5"
              aria-hidden="true"
            />
          </span>
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="truncate text-[10px] font-medium uppercase tracking-wider text-muted sm:text-[11px]">
              Nuova edizione
            </span>
            <span className="truncate text-xs font-semibold text-foreground sm:text-sm">
              Manuale di psicometria
            </span>
          </span>
        </div>

        {/* Tarjeta flotante inferior derecha: contenida en mobile y lg (1024px) para evitar recorte */}
        <div className="pointer-events-none absolute bottom-3.5 right-2.5 z-10 flex max-w-[calc(100%-1.25rem)] items-center gap-2 rounded-xl border border-white/60 bg-white/85 px-2.5 py-2 shadow-lg shadow-primary/15 backdrop-blur-md motion-safe:animate-float-delayed sm:-right-4 sm:bottom-9 sm:gap-2.5 sm:rounded-2xl sm:px-3.5 sm:py-2.5 lg:right-2 xl:-right-5 dark:border-white/10 dark:bg-surface/80">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground sm:h-8 sm:w-8 sm:rounded-xl">
            <PiChartLineUpBold
              className="h-4 w-4 sm:h-4.5 sm:w-4.5"
              aria-hidden="true"
            />
          </span>
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="truncate text-xs font-semibold text-foreground sm:text-sm">
              +120 test validati
            </span>
            <span className="truncate text-[10px] font-medium text-muted sm:text-[11px]">
              Norme aggiornate 2026
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}
