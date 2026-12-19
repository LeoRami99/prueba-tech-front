<div class="contact-form-wrap">
    {{-- Estado de éxito visual al enviar --}}
    <div
        id="contact-success"
        role="status"
        aria-live="polite"
        data-contact-success
        class="contact-success"
        hidden
    >
        <div class="contact-success__inner">
            <span class="contact-success__icon">
                @include('partials.ui.icon', ['name' => 'check-circle', 'class' => 'contact-success__svg'])
            </span>
            <div class="contact-success__content">
                <h3 class="contact-success__title">
                    Messaggio inviato con successo
                </h3>
                <p class="contact-success__text">
                    Grazie per averci scritto. Il nostro team di supporto
                    scientifico e commerciale ti risponderà al più presto
                    all'indirizzo indicato.
                </p>
                <button
                    type="button"
                    data-contact-reset
                    class="btn btn--link btn--inline contact-success__reset"
                >
                    Invia un altro messaggio
                </button>
            </div>
        </div>
    </div>

    {{-- Formulario de contacto con validación client-side --}}
    <form id="contact-form" novalidate data-contact-form class="contact-form">
        <div class="contact-form__row">
            @include('partials.ui.input', [
                'id' => 'contact-name',
                'name' => 'name',
                'type' => 'text',
                'autocomplete' => 'name',
                'required' => true,
                'label' => 'Nome e cognome',
                'placeholder' => 'Es. Dott.ssa Giulia Moretti',
                'icon' => 'user',
            ])

            @include('partials.ui.input', [
                'id' => 'contact-email',
                'name' => 'email',
                'type' => 'email',
                'autocomplete' => 'email',
                'required' => true,
                'label' => 'Email professionale',
                'placeholder' => 'nome@studio.it',
                'icon' => 'envelope',
            ])
        </div>

        @include('partials.ui.textarea', [
            'id' => 'contact-message',
            'name' => 'message',
            'required' => true,
            'rows' => 4,
            'label' => 'Messaggio',
            'placeholder' => 'Indica il test psicologico, il corso di formazione o il supporto di cui hai bisogno...',
            'hint' => '<span data-message-counter class="contact-form__counter">0 / 10 min.</span>',
        ])

        <div class="contact-form__footer">
            <p class="contact-form__note">
                I campi contrassegnati con <span class="contact-form__asterisk">*</span> sono obbligatori.
            </p>

            <button
                type="submit"
                class="btn btn--primary btn--lg btn--pill contact-form__submit"
            >
                <span class="btn__icon">
                    @include('partials.ui.icon', ['name' => 'paper-plane', 'class' => 'contact-form__submit-svg'])
                </span>
                <span>Invia messaggio</span>
            </button>
        </div>
    </form>
</div>
