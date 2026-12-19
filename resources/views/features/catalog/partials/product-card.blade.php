@php
    $isTest = $product['type'] === 'test';
@endphp

<article class="product-card" data-card-id="{{ $product['id'] }}">
    {{-- Cabecera visual con imagen, badge de formato y porcentaje de descuento --}}
    <div class="product-card__media">
        <img
            src="{{ $product['image']['src'] }}"
            alt="{{ $product['image']['alt'] }}"
            loading="eager"
            data-product-img
            class="product-card__image"
        >

        <div aria-hidden="true" class="product-card__fallback" data-product-fallback hidden>
            @include('partials.ui.icon', ['name' => $product['formatIcon'], 'class' => 'product-card__fallback-svg'])
            <span class="product-card__fallback-label">{{ $product['category'] }}</span>
        </div>

        <div aria-hidden="true" class="product-card__scrim"></div>

        {{-- Badge de formato (Cartaceo | Digitale | Corso online | In presenza) --}}
        <span class="product-card__badge product-card__badge--{{ $product['formatModifier'] }}">
            @include('partials.ui.icon', [
                'name' => $product['formatIcon'],
                'class' => 'product-card__badge-svg product-card__badge-svg--' . $product['formatModifier'],
            ])
            <span>{{ $product['format'] }}</span>
        </span>

        {{-- Píldora de ahorro --}}
        @if($product['discountPercent'] > 0)
            <span class="product-card__discount">
                -{{ $product['discountPercent'] }}%
            </span>
        @endif
    </div>

    {{-- Cuerpo de la card --}}
    <div class="product-card__body">
        <p class="product-card__category">{{ $product['category'] }}</p>

        <h3 class="product-card__title">{{ $product['name'] }}</h3>

        <p class="product-card__description">{{ $product['description'] }}</p>

        {{-- Metadatos clínicos / formativos --}}
        <dl class="product-card__meta">
            <div class="product-card__meta-row">
                @include('partials.ui.icon', ['name' => 'user-circle', 'class' => 'product-card__meta-svg'])
                <dt class="sr-only">{{ $product['personLabel'] }}</dt>
                <dd class="product-card__meta-value product-card__meta-value--truncate">
                    <span class="product-card__meta-key">{{ $product['personLabel'] }}:</span>
                    <span class="product-card__meta-strong">{{ $product['personName'] }}</span>
                </dd>
            </div>

            <div class="product-card__meta-row">
                @if($isTest)
                    @include('partials.ui.icon', ['name' => 'users', 'class' => 'product-card__meta-svg'])
                    <dt class="sr-only">Fascia d'età di applicazione</dt>
                    <dd class="product-card__meta-value">
                        <span class="product-card__meta-key">Età:</span>
                        <span class="product-card__meta-strong">{{ $product['ageRange'] }} anni</span>
                    </dd>
                @else
                    @include('partials.ui.icon', ['name' => 'calendar', 'class' => 'product-card__meta-svg'])
                    <dt class="sr-only">Data di inizio</dt>
                    <dd class="product-card__meta-value">
                        <span class="product-card__meta-key">Inizio:</span>
                        <time datetime="{{ $product['startDate'] }}" class="product-card__meta-strong">
                            {{ $product['formattedStartDate'] }}
                        </time>
                    </dd>
                @endif
            </div>
        </dl>

        {{-- Pie de card: jerarquía de precios en formato italiano + botón de acción --}}
        <div class="product-card__footer-wrap">
            <div class="product-card__footer">
                <div class="product-card__prices">
                    <span class="product-card__price-original">
                        <span class="sr-only">Prezzo originale: </span>{{ $product['formattedOriginalPrice'] }}
                    </span>
                    <span class="product-card__price-current">
                        <span class="sr-only">Prezzo scontato: </span>{{ $product['formattedDiscountedPrice'] }}
                    </span>
                </div>

                @if($isTest)
                    <button
                        type="button"
                        aria-pressed="false"
                        data-cart-toggle="{{ $product['id'] }}"
                        class="btn btn--primary btn--sm btn--pill product-card__cta"
                    >
                        <span class="btn__icon" data-cart-icon-add>
                            @include('partials.ui.icon', ['name' => 'cart-simple', 'class' => 'product-card__cta-svg'])
                        </span>
                        <span class="btn__icon" data-cart-icon-check hidden>
                            @include('partials.ui.icon', ['name' => 'check', 'class' => 'product-card__cta-svg'])
                        </span>
                        <span data-cart-btn-label>Aggiungi al carrello</span>
                    </button>
                @else
                    <button
                        type="button"
                        data-detail-open="{{ $product['id'] }}"
                        class="btn btn--soft btn--sm btn--pill product-card__cta"
                    >
                        <span>Scopri di più</span>
                    </button>
                @endif
            </div>
        </div>
    </div>
</article>
