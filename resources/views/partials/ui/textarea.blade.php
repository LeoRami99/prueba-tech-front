@php
    $id = $id ?? '';
    $name = $name ?? '';
    $label = $label ?? '';
    $placeholder = $placeholder ?? '';
    $rows = $rows ?? 4;
    $required = $required ?? false;
    $hint = $hint ?? null;
    $errorId = $id . '-error';
@endphp

<div class="field" data-field="{{ $name }}">
    <div class="field__header">
        <label for="{{ $id }}" class="field__label">
            <span>{{ $label }}</span>
            @if($required)
                <span aria-hidden="true" class="field__required">*</span>
            @endif
        </label>

        @if($hint)
            <span class="field__hint">{!! $hint !!}</span>
        @endif
    </div>

    <textarea
        id="{{ $id }}"
        name="{{ $name }}"
        rows="{{ $rows }}"
        placeholder="{{ $placeholder }}"
        @if($required) required @endif
        data-field-input
        data-error-id="{{ $errorId }}"
        class="field__input field__textarea"
    ></textarea>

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
