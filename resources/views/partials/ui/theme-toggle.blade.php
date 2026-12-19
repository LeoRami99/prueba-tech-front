@php
    $compact = $compact ?? false;
@endphp

<button
    type="button"
    data-theme-toggle
    title="Cambia tra tema chiaro e tema scuro"
    aria-label="Cambia tra tema chiaro e tema scuro"
    aria-pressed="false"
    class="btn {{ $compact ? 'btn--ghost btn--icon btn--pill' : 'btn--secondary btn--xs' }} theme-toggle {{ $class ?? '' }}"
>
    <span class="theme-toggle__icon theme-toggle__icon--light theme-icon-light">
        @include('partials.ui.icon', ['name' => 'moon', 'class' => 'theme-toggle__svg'])
        @unless($compact)
            <span>Scuro</span>
        @endunless
    </span>

    <span class="theme-toggle__icon theme-toggle__icon--dark theme-icon-dark">
        @include('partials.ui.icon', ['name' => 'sun', 'class' => 'theme-toggle__svg theme-toggle__svg--accent'])
        @unless($compact)
            <span>Chiaro</span>
        @endunless
    </span>
</button>
