<header class="header" data-header>
    <div class="header__container">
        <div class="header__bar">
            <a
                href="#inicio"
                aria-label="{{ $brandName['full'] }}"
                class="header__logo-link"
            >
                @include('partials.ui.brand-logo', ['brandName' => $brandName])
            </a>

            {{-- Navegación principal desktop: Test, Formazione, Risorse, Contatti --}}
            @include('partials.layout.navbar', ['navItems' => $navItems, 'mobile' => false])

            {{-- Controles derechos: Buscador en vivo + Botón Accedi + Carrito + Tema --}}
            <div class="header__actions">
                {{-- Buscador de productos integrado en el Header (desktop) --}}
                <form role="search" class="header__search" data-header-search-form>
                    <label for="header-desktop-search" class="sr-only">
                        Cerca prodotti per nome
                    </label>
                    <span aria-hidden="true" class="header__search-icon">
                        @include('partials.ui.icon', ['name' => 'search', 'class' => 'header__search-svg'])
                    </span>
                    <input
                        id="header-desktop-search"
                        type="search"
                        placeholder="Cerca test o corsi..."
                        autocomplete="off"
                        data-catalog-search
                        class="header__search-input"
                    >
                    <button
                        type="button"
                        aria-label="Cancella ricerca"
                        data-catalog-search-clear
                        class="header__search-clear"
                        hidden
                    >
                        @include('partials.ui.icon', ['name' => 'close-circle', 'class' => 'header__search-clear-svg'])
                    </button>
                </form>

                {{-- Botón "Accedi" (solo visual, según especificación) --}}
                <button
                    type="button"
                    aria-label="Accedi all'area riservata"
                    class="btn btn--secondary btn--md btn--pill header__auth-btn"
                >
                    @include('partials.ui.icon', ['name' => 'person-circle', 'class' => 'header__auth-svg'])
                    <span>{{ $headerAuthCta['label'] }}</span>
                </button>

                <div class="header__utility-group">
                    {{-- Toggle buscador móvil/tablet --}}
                    <button
                        type="button"
                        aria-label="Apri ricerca prodotti"
                        aria-expanded="false"
                        data-mobile-search-toggle
                        class="header__icon-btn header__icon-btn--mobile-only"
                    >
                        @include('partials.ui.icon', ['name' => 'search', 'class' => 'header__icon-svg'])
                    </button>

                    {{-- Carrito con contador sincronizado --}}
                    <a
                        href="#catalogo"
                        aria-label="Carrello"
                        data-cart-header-link
                        class="header__icon-btn"
                    >
                        @include('partials.ui.icon', ['name' => 'cart-outline', 'class' => 'header__icon-svg'])
                        <span
                            aria-hidden="true"
                            data-cart-header-badge
                            class="header__cart-badge"
                            hidden
                        >0</span>
                    </a>

                    <span aria-hidden="true" class="header__divider"></span>

                    @include('partials.ui.theme-toggle', ['compact' => true])

                    {{-- Toggle menú móvil/tablet --}}
                    <button
                        type="button"
                        aria-label="Apri menu"
                        aria-expanded="false"
                        data-mobile-menu-toggle
                        class="header__icon-btn header__icon-btn--mobile-only"
                    >
                        <span data-menu-icon-open>
                            @include('partials.ui.icon', ['name' => 'menu', 'class' => 'header__icon-svg'])
                        </span>
                        <span data-menu-icon-close hidden>
                            @include('partials.ui.icon', ['name' => 'close', 'class' => 'header__icon-svg'])
                        </span>
                    </button>
                </div>
            </div>
        </div>

        {{-- Barra de búsqueda desplegable en móvil y tablet --}}
        <div class="header__mobile-search" data-mobile-search-panel hidden>
            <form role="search" class="header__mobile-search-form" data-header-search-form>
                <label for="header-mobile-search" class="sr-only">
                    Cerca prodotti per nome
                </label>
                <div class="header__mobile-search-field">
                    <span aria-hidden="true" class="header__mobile-search-icon">
                        @include('partials.ui.icon', ['name' => 'search', 'class' => 'header__mobile-search-svg'])
                    </span>
                    <input
                        id="header-mobile-search"
                        type="search"
                        placeholder="Cerca test o corso per nome..."
                        autocomplete="off"
                        data-catalog-search
                        data-mobile-search-input
                        class="header__mobile-search-input"
                    >
                    <button
                        type="button"
                        aria-label="Cancella ricerca"
                        data-catalog-search-clear
                        class="header__mobile-search-clear"
                        hidden
                    >
                        @include('partials.ui.icon', ['name' => 'close-circle', 'class' => 'header__mobile-search-svg'])
                    </button>
                </div>
                <button type="submit" class="header__mobile-search-submit">
                    Cerca
                </button>
            </form>
        </div>
    </div>

    {{-- Panel de navegación móvil --}}
    <div class="header__mobile-drawer" data-mobile-menu-panel hidden>
        @include('partials.layout.navbar', ['navItems' => $navItems, 'mobile' => true])

        <div class="header__mobile-drawer-footer">
            <button
                type="button"
                aria-label="Accedi all'area riservata"
                data-mobile-auth-btn
                class="header__mobile-auth-btn"
            >
                @include('partials.ui.icon', ['name' => 'person-circle', 'class' => 'header__icon-svg'])
                <span>{{ $headerAuthCta['label'] }}</span>
            </button>
        </div>
    </div>
</header>
