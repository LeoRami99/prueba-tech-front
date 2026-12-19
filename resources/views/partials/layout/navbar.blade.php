@php
    $mobile = $mobile ?? false;
@endphp

@if($mobile)
    <nav aria-label="Navigazione principale mobile" class="navbar navbar--mobile">
        <ul class="navbar__mobile-list">
            @foreach($navItems as $item)
                <li class="navbar__mobile-item">
                    <a
                        href="{{ $item['href'] }}"
                        @if(!empty($item['categoryFilter']))
                            data-nav-category="{{ $item['categoryFilter'] }}"
                        @endif
                        data-mobile-nav-link
                        class="navbar__mobile-link"
                    >
                        {{ $item['label'] }}
                    </a>
                </li>
            @endforeach
        </ul>
    </nav>
@else
    <nav aria-label="Navigazione principale" class="navbar navbar--desktop">
        <ul class="navbar__list">
            @foreach($navItems as $item)
                <li class="navbar__item">
                    <a
                        href="{{ $item['href'] }}"
                        @if(!empty($item['categoryFilter']))
                            data-nav-category="{{ $item['categoryFilter'] }}"
                        @endif
                        class="navbar__link"
                    >
                        {{ $item['label'] }}
                    </a>
                </li>
            @endforeach
        </ul>
    </nav>
@endif
