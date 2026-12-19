<div class="catalog-filters">
    {{-- Barra superior: Buscador por nombre + contador vivo --}}
    <div class="catalog-filters__top">
        <div role="search" class="catalog-filters__search">
            <label for="catalog-filter-search" class="sr-only">
                Cerca prodotti per nome
            </label>
            <span aria-hidden="true" class="catalog-filters__search-icon">
                @include('partials.ui.icon', ['name' => 'search', 'class' => 'catalog-filters__search-svg'])
            </span>
            <input
                id="catalog-filter-search"
                type="search"
                placeholder="Cerca test o corso per nome..."
                autocomplete="off"
                data-catalog-search
                class="catalog-filters__search-input"
            >
            <button
                type="button"
                aria-label="Cancella ricerca"
                data-catalog-search-clear
                class="catalog-filters__search-clear"
                hidden
            >
                @include('partials.ui.icon', ['name' => 'close-circle', 'class' => 'catalog-filters__search-clear-svg'])
            </button>
        </div>

        <div aria-live="polite" class="catalog-filters__status">
            <span class="catalog-filters__count-label">
                @include('partials.ui.icon', ['name' => 'adjustments', 'class' => 'catalog-filters__status-svg'])
                <span>
                    <strong class="catalog-filters__count-number" data-filtered-count>{{ $totalCount }}</strong>
                    <span data-filtered-label>{{ $totalCount === 1 ? 'prodotto disponibile' : 'prodotti disponibili' }}</span>
                </span>
            </span>

            <button
                type="button"
                data-reset-filters
                class="btn btn--link btn--inline catalog-filters__reset"
                hidden
            >
                Reimposta filtri
            </button>
        </div>
    </div>

    {{-- Pills de categorías con filtro "Tutti" --}}
    <div
        role="group"
        aria-label="Filtra catalogo per categoria"
        class="catalog-filters__pills"
    >
        <button
            type="button"
            aria-pressed="true"
            data-category-pill="Tutti"
            class="catalog-filters__pill catalog-filters__pill--active"
        >
            <span>Tutti</span>
            <span class="catalog-filters__pill-count catalog-filters__pill-count--active" data-category-count="Tutti">
                {{ $totalCount }}
            </span>
        </button>

        @foreach($categories as $category)
            <button
                type="button"
                aria-pressed="false"
                data-category-pill="{{ $category }}"
                class="catalog-filters__pill"
            >
                <span>{{ $category }}</span>
                <span class="catalog-filters__pill-count" data-category-count="{{ $category }}">
                    {{ $countsByCategory[$category] ?? 0 }}
                </span>
            </button>
        @endforeach
    </div>
</div>
