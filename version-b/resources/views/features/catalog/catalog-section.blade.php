<section id="catalogo" aria-labelledby="catalogo-heading" class="catalog" data-catalog-section>
    <div class="catalog__container">
        {{-- Encabezado editorial de la sección + resumen interactivo del carrito --}}
        <div class="catalog__header">
            <div class="catalog__intro">
                <h2 id="catalogo-heading" class="catalog__title">
                    Catalogo Test e Formazione
                </h2>
                <p class="catalog__subtitle">
                    Strumenti psicometrici standardizzati e percorsi formativi
                    accreditati per la valutazione clinica, scolastica e
                    organizzativa.
                </p>
            </div>

            <div
                aria-live="polite"
                data-cart-summary
                class="catalog__cart-summary"
                hidden
            >
                <span class="catalog__cart-icon">
                    @include('partials.ui.icon', ['name' => 'cart-simple', 'class' => 'catalog__cart-svg'])
                </span>
                <div class="catalog__cart-copy">
                    <p class="catalog__cart-count" data-cart-summary-count>
                        0 prodotti selezionati
                    </p>
                    <p class="catalog__cart-total" data-cart-summary-total>
                        0,00&nbsp;€
                    </p>
                </div>
            </div>
        </div>

        {{-- Controles de filtrado por categoría y búsqueda por nombre --}}
        <div class="catalog__filters-wrap">
            @include('features.catalog.partials.catalog-filters', [
                'categories' => $categories,
                'totalCount' => count($products),
                'countsByCategory' => $countsByCategory,
            ])
        </div>

        {{-- Grilla responsiva de productos (1 col / carrusel mobile, 2 tablet, 3 desktop) --}}
        <div class="catalog__grid-wrap">
            @include('features.catalog.partials.product-grid', [
                'products' => $products,
            ])
        </div>
    </div>

    {{-- Modal basado en <dialog> nativo para "Scopri di più" --}}
    @include('features.catalog.partials.product-detail-dialog')

    {{-- Payload JSON estructurado para interactividad jQuery (modal + carrito + contadores) --}}
    <script type="application/json" id="catalog-products-data">{!! json_encode($products, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) !!}</script>
</section>
