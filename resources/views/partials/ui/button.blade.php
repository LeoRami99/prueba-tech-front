@php
    $variant = $variant ?? 'primary';
    $size = $size ?? 'md';
    $type = $type ?? 'button';
    $pill = $pill ?? false;
    $text = $text ?? '';
    $icon = $icon ?? null;
    $href = $href ?? null;
    $extraClass = $class ?? '';
    $classes = trim(sprintf(
        'btn btn--%s btn--%s %s %s',
        $variant,
        $size,
        $pill ? 'btn--pill' : '',
        $extraClass
    ));
@endphp

@if($href)
    <a href="{{ $href }}" class="{{ $classes }}">
        @if($icon)
            <span class="btn__icon">
                @include('partials.ui.icon', ['name' => $icon])
            </span>
        @endif
        <span>{{ $text }}</span>
    </a>
@else
    <button type="{{ $type }}" class="{{ $classes }}">
        @if($icon)
            <span class="btn__icon">
                @include('partials.ui.icon', ['name' => $icon])
            </span>
        @endif
        <span>{{ $text }}</span>
    </button>
@endif
