@php
    $id = $id ?? 'app-dialog';
    $size = $size ?? 'md';
    $closeLabel = $closeLabel ?? 'Chiudi finestra';
    $titleId = $id . '-title';
    $descriptionId = $id . '-description';
@endphp

<dialog
    id="{{ $id }}"
    aria-labelledby="{{ $titleId }}"
    aria-describedby="{{ $descriptionId }}"
    class="dialog dialog--{{ $size }} {{ $class ?? '' }}"
>
    <div class="dialog__panel">
        <button
            type="button"
            aria-label="{{ $closeLabel }}"
            data-dialog-close
            class="btn btn--icon-outline btn--icon btn--pill dialog__close"
        >
            @include('partials.ui.icon', ['name' => 'close', 'class' => 'dialog__close-svg'])
        </button>

        <header class="dialog__header dialog__header--with-close">
            @isset($headerMeta)
                <div class="dialog__meta">{!! $headerMeta !!}</div>
            @endisset

            @isset($title)
                <h3 id="{{ $titleId }}" class="dialog__title">{{ $title }}</h3>
            @endisset

            @isset($description)
                <p id="{{ $descriptionId }}" class="dialog__description">{{ $description }}</p>
            @endisset
        </header>

        <div class="dialog__body">
            {!! $slot ?? '' !!}
        </div>

        @isset($footer)
            <footer class="dialog__footer">{!! $footer !!}</footer>
        @endisset
    </div>
</dialog>
