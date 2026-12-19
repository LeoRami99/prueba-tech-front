@php
    $id = $id ?? '';
    $name = $name ?? '';
    $type = $type ?? 'text';
    $label = $label ?? '';
    $placeholder = $placeholder ?? '';
    $autocomplete = $autocomplete ?? 'off';
    $required = $required ?? false;
    $icon = $icon ?? null;
    $errorId = $id . '-error';
@endphp

<div class="field" data-field="{{ $name }}">
    <label for="{{ $id }}" class="field__label">
        <span>{{ $label }}</span>
        @if($required)
            <span aria-hidden="true" class="field__required">*</span>
        @endif
    </label>

    <div class="field__control">
        @if($icon)
            <span aria-hidden="true" class="field__icon" data-field-icon>
                @include('partials.ui.icon', ['name' => $icon, 'class' => 'field__icon-svg'])
            </span>
        @endif

        <input
            id="{{ $id }}"
            name="{{ $name }}"
            type="{{ $type }}"
            autocomplete="{{ $autocomplete }}"
            placeholder="{{ $placeholder }}"
            @if($required) required @endif
            data-field-input
            data-error-id="{{ $errorId }}"
            class="field__input {{ $icon ? 'field__input--with-icon' : '' }}"
        >
    </div>

    <p
        id="{{ $errorId }}"
        role="alert"
        data-field-error
        class="field__error"
        hidden
    >
        @include('partials.ui.icon', ['name' => 'warning-circle', 'class' => 'field__error-svg'])
        <span data-field-error-text></span>
    </p>
</div>
