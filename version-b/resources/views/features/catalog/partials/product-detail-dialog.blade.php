<dialog
    id="product-detail-dialog"
    aria-labelledby="product-dialog-title"
    aria-describedby="product-dialog-description"
    class="dialog dialog--md"
    data-detail-dialog
>
    <div class="dialog__panel">
        <button
            type="button"
            aria-label="Chiudi scheda prodotto"
            data-dialog-close
            class="btn btn--icon-outline btn--icon btn--pill dialog__close"
        >
            @include('partials.ui.icon', ['name' => 'close', 'class' => 'dialog__close-svg'])
        </button>

        <header class="dialog__header dialog__header--with-close">
            <div class="dialog__meta">
                <span class="product-detail__badge" data-dialog-format></span>
                <span class="product-detail__category" data-dialog-category></span>
            </div>

            <h3 id="product-dialog-title" class="dialog__title" data-dialog-title></h3>

            <p id="product-dialog-description" class="dialog__description" data-dialog-description></p>
        </header>

        <div class="dialog__body">
            <dl class="product-detail__meta">
                <div class="product-detail__meta-row">
                    @include('partials.ui.icon', ['name' => 'user-circle', 'class' => 'product-detail__meta-svg'])
                    <dt class="product-detail__meta-key" data-dialog-person-label>Docente:</dt>
                    <dd class="product-detail__meta-val" data-dialog-person-value></dd>
                </div>

                <div class="product-detail__meta-row">
                    <span data-dialog-icon-age hidden>
                        @include('partials.ui.icon', ['name' => 'users', 'class' => 'product-detail__meta-svg'])
                    </span>
                    <span data-dialog-icon-date>
                        @include('partials.ui.icon', ['name' => 'calendar', 'class' => 'product-detail__meta-svg'])
                    </span>
                    <dt class="product-detail__meta-key" data-dialog-secondary-label>Data di inizio:</dt>
                    <dd class="product-detail__meta-val" data-dialog-secondary-value></dd>
                </div>
            </dl>
        </div>

        <footer class="dialog__footer">
            <div class="product-detail__footer">
                <div>
                    <div class="product-detail__price-top">
                        <span class="product-detail__price-original" data-dialog-original-price></span>
                        <span class="product-detail__discount" data-dialog-discount hidden></span>
                    </div>
                    <p class="product-detail__price-current" data-dialog-discounted-price></p>
                </div>

                <button
                    type="button"
                    data-dialog-cart-btn
                    class="btn btn--primary btn--md btn--pill product-detail__cart-btn"
                >
                    <span class="btn__icon" data-dialog-cart-icon-add>
                        @include('partials.ui.icon', ['name' => 'cart-simple', 'class' => 'product-card__cta-svg'])
                    </span>
                    <span class="btn__icon" data-dialog-cart-icon-check hidden>
                        @include('partials.ui.icon', ['name' => 'check', 'class' => 'product-card__cta-svg'])
                    </span>
                    <span data-dialog-cart-label>Aggiungi al carrello</span>
                </button>
            </div>
        </footer>
    </div>
</dialog>
