<div class="hero-visual">
    <div aria-hidden="true" class="hero-visual__glow"></div>

    <div class="hero-visual__stage">
        <div aria-hidden="true" class="hero-visual__frame-outline"></div>

        <div class="hero-visual__media">
            <img
                src="{{ asset('images/girl-book.webp') }}"
                alt="Una persona legge con attenzione un manuale seduta accanto alla finestra"
                loading="eager"
                fetchpriority="high"
                class="hero-visual__image"
            >
            <div aria-hidden="true" class="hero-visual__overlay"></div>
        </div>

        {{-- Tarjeta flotante superior izquierda --}}
        <div class="hero-visual__badge hero-visual__badge--top">
            <span class="hero-visual__badge-icon hero-visual__badge-icon--primary">
                @include('partials.ui.icon', ['name' => 'book-open-fill', 'class' => 'hero-visual__badge-svg'])
            </span>
            <span class="hero-visual__badge-copy">
                <span class="hero-visual__badge-eyebrow">Nuova edizione</span>
                <span class="hero-visual__badge-title">Manuale di psicometria</span>
            </span>
        </div>

        {{-- Tarjeta flotante inferior derecha --}}
        <div class="hero-visual__badge hero-visual__badge--bottom">
            <span class="hero-visual__badge-icon hero-visual__badge-icon--accent">
                @include('partials.ui.icon', ['name' => 'chart-line-up', 'class' => 'hero-visual__badge-svg'])
            </span>
            <span class="hero-visual__badge-copy">
                <span class="hero-visual__badge-title">+120 test validati</span>
                <span class="hero-visual__badge-sub">Norme aggiornate 2026</span>
            </span>
        </div>
    </div>
</div>
