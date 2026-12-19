import Image from "next/image";
import Form from "./Form";

const FormSection = () => {
  return (
    <section
      id="contatti"
      aria-labelledby="contatti-titolo"
      className="bg-background py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Columna visual con datos de contacto superpuestos */}
          <div className="relative flex min-h-88 flex-col justify-end overflow-hidden rounded-3xl border border-border bg-primary/10 shadow-xl shadow-primary/10 sm:min-h-96 lg:col-span-5 lg:min-h-full dark:shadow-black/40">
            <Image
              src="https://images.unsplash.com/photo-1615840287214-7ff58936c4cf?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
              alt="Consulenza professionale Giunti Psychometrics"
              fill
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-cover"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#0F2D52]/95 via-[#0F2D52]/55 to-[#1B4F8A]/20 dark:from-[#050B14]/95 dark:via-[#050B14]/65 dark:to-transparent"
            />

            <div className="relative z-10 p-6 text-white sm:p-8">
              <p className="mt-4 text-xl font-bold leading-snug tracking-tight sm:text-2xl">
                Un team specialistico al fianco della tua pratica clinica e
                formativa.
              </p>
            </div>
          </div>

          {/* Columna del formulario */}
          <div className="flex flex-col justify-center rounded-3xl border border-border bg-surface p-6 shadow-xl shadow-primary/8 sm:p-10 lg:col-span-7 lg:p-12 dark:shadow-black/40">
            <h2
              id="contatti-titolo"
              className="text-3xl font-black tracking-tight text-foreground sm:text-4xl"
            >
              Contattaci
            </h2>
            <p className="mt-3 max-w-[54ch] text-base leading-relaxed text-muted">
              Hai domande su un test psicologico, sulle licenze digitali o sui
              prossimi corsi di formazione? Scrivici e riceverai una risposta
              personalizzata.
            </p>

            <Form />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FormSection;
