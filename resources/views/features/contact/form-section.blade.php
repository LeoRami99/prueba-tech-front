<section id="contatti" aria-labelledby="contatti-titolo" class="contact-section">
    <div class="contact-section__container">
        <div class="contact-section__grid">
            {{-- Columna visual con cita editorial superpuesta --}}
            <div class="contact-section__visual">
                <img
                    src="https://images.unsplash.com/photo-1615840287214-7ff58936c4cf?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
                    alt="Consulenza professionale Giunti Psychometrics"
                    loading="lazy"
                    class="contact-section__visual-image"
                >

                <div aria-hidden="true" class="contact-section__visual-overlay"></div>

                <div class="contact-section__visual-content">
                    <p class="contact-section__visual-quote">
                        Un team specialistico al fianco della tua pratica clinica e
                        formativa.
                    </p>
                </div>
            </div>

            {{-- Columna del formulario --}}
            <div class="contact-section__card">
                <h2 id="contatti-titolo" class="contact-section__title">
                    Contattaci
                </h2>
                <p class="contact-section__subtitle">
                    Hai domande su un test psicologico, sulle licenze digitali o sui
                    prossimi corsi di formazione? Scrivici e riceverai una risposta
                    personalizzata.
                </p>

                @include('features.contact.partials.form')
            </div>
        </div>
    </div>
</section>
