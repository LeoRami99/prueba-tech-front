<section id="inicio" class="hero">
    <div class="hero__container">
        {{-- Columna de texto --}}
        <div class="hero__content">
            <h1 class="hero__title">
                Test psicologici e corsi di formazione
            </h1>

            <p class="hero__subtitle">
                Disponibile la nuova edizione del questionario per la valutazione
                clinica della personalità e della psicopatologia negli adulti
            </p>

            <div class="hero__actions">
                <a href="#catalogo" class="btn btn--primary btn--lg btn--pill hero__cta">
                    <span class="btn__icon">
                        @include('partials.ui.icon', ['name' => 'catalog', 'class' => 'hero__cta-svg'])
                    </span>
                    <span>Esplora il catalogo</span>
                </a>
            </div>

            <div class="hero__stats">
                <div class="hero__stat">
                    <p class="hero__stat-value">50+</p>
                    <p class="hero__stat-label">Test psicologici</p>
                </div>
                <div class="hero__stat">
                    <p class="hero__stat-value">30+</p>
                    <p class="hero__stat-label">Corsi di formazione</p>
                </div>
                <div class="hero__stat">
                    <p class="hero__stat-value">2.000+</p>
                    <p class="hero__stat-label">Professionisti formati</p>
                </div>
            </div>
        </div>

        {{-- Columna visual --}}
        <div class="hero__visual-col">
            @include('partials.ui.hero-visual')
        </div>
    </div>
</section>
