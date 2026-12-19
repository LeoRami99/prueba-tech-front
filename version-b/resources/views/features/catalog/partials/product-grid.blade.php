@php
    $totalProducts = count($products);
@endphp

<div class="product-grid" data-product-grid>
    {{-- Controles del carrusel visibles únicamente en mobile (< 768px) --}}
    <div class="product-grid__carousel-bar" data-carousel-bar @if($totalProducts <= 1) hidden @endif>
        <p aria-live="polite" class="product-grid__carousel-status">
            Prodotto <span class="product-grid__carousel-num" data-carousel-current>1</span>
            di <span class="product-grid__carousel-num" data-carousel-total>{{ $totalProducts }}</span>
        </p>

        <div class="product-grid__carousel-nav">
            <button
                type="button"
                aria-label="Prodotto precedente"
                data-carousel-prev
                disabled
                class="btn btn--secondary btn--icon btn--pill"
            >
                @include('partials.ui.icon', ['name' => 'caret-left', 'class' => 'product-grid__nav-svg'])
            </button>
            <button
                type="button"
                aria-label="Prodotto successivo"
                data-carousel-next
                @if($totalProducts <= 1) disabled @endif
                class="btn btn--secondary btn--icon btn--pill"
            >
                @include('partials.ui.icon', ['name' => 'caret-right', 'class' => 'product-grid__nav-svg'])
            </button>
        </div>
    </div>

    {{-- Pista híbrida: carrusel táctil scroll-snap en mobile (< 768px) y grilla 2/3 col en tablet/desktop --}}
    <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Catalogo prodotti"
        data-carousel-track
        class="product-grid__track no-scrollbar"
    >
        @foreach($products as $index => $product)
            <div
                data-carousel-slide
                data-product-item
                data-product-id="{{ $product['id'] }}"
                data-product-category="{{ $product['category'] }}"
                data-product-name="{{ $product['name'] }}"
                data-product-search="{{ $product['normalizedName'] }}"
                aria-label="{{ $index + 1 }} di {{ $totalProducts }}"
                class="product-grid__slide"
            >
                @include('features.catalog.partials.product-card', ['product' => $product])
            </div>
        @endforeach
    </div>

    {{-- Indicadores táctiles (dots) en mobile (< 768px) --}}
    <div
        role="tablist"
        aria-label="Seleziona prodotto nel carosello"
        data-carousel-dots
        class="product-grid__dots"
        @if($totalProducts <= 1) hidden @endif
    >
        @foreach($products as $index => $product)
            <button
                type="button"
                role="tab"
                aria-selected="{{ $index === 0 ? 'true' : 'false' }}"
                aria-label="Vai a {{ $product['name'] }}"
                data-carousel-dot="{{ $index }}"
                class="product-grid__dot-btn"
            >
                <span
                    aria-hidden="true"
                    class="product-grid__dot {{ $index === 0 ? 'product-grid__dot--active' : '' }}"
                ></span>
            </button>
        @endforeach
    </div>

    {{-- Estado vacío cuando ningún producto coincide con la búsqueda/categoría --}}
    <div class="product-grid__empty" data-catalog-empty hidden>
        <span class="product-grid__empty-icon">
            @include('partials.ui.icon', ['name' => 'magnifying-glass', 'class' => 'product-grid__empty-svg'])
        </span>
        <h3 class="product-grid__empty-title">
            Nessun prodotto trovato
        </h3>
        <p class="product-grid__empty-text" data-catalog-empty-message>
            Non ci sono prodotti disponibili per i filtri selezionati.
        </p>
        <button
            type="button"
            data-reset-filters
            class="btn btn--primary btn--sm btn--pill product-grid__empty-btn"
        >
            Mostra tutti i prodotti
        </button>
    </div>
</div>
