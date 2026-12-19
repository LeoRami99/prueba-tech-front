@php
    $name = $name ?? '';
    $class = trim('icon ' . ($class ?? ''));
@endphp

@switch($name)
    @case('search')
        <svg aria-hidden="true" viewBox="0 0 512 512" fill="none" stroke="currentColor" stroke-width="36" stroke-linecap="round" stroke-linejoin="round" class="{{ $class }}">
            <circle cx="221" cy="221" r="149" />
            <line x1="338.29" y1="338.29" x2="448" y2="448" />
        </svg>
        @break

    @case('close-circle')
        <svg aria-hidden="true" viewBox="0 0 512 512" fill="currentColor" class="{{ $class }}">
            <path d="M256 48C141.31 48 48 141.31 48 256s93.31 208 208 208 208-93.31 208-208S370.69 48 256 48zm75.31 260.69a16 16 0 1 1-22.62 22.62L256 278.63l-52.69 52.68a16 16 0 0 1-22.62-22.62L233.37 256l-52.68-52.69a16 16 0 0 1 22.62-22.62L256 233.37l52.69-52.68a16 16 0 0 1 22.62 22.62L278.63 256z" />
        </svg>
        @break

    @case('close')
        <svg aria-hidden="true" viewBox="0 0 512 512" fill="none" stroke="currentColor" stroke-width="40" stroke-linecap="round" stroke-linejoin="round" class="{{ $class }}">
            <line x1="368" y1="368" x2="144" y2="144" />
            <line x1="368" y1="144" x2="144" y2="368" />
        </svg>
        @break

    @case('menu')
        <svg aria-hidden="true" viewBox="0 0 512 512" fill="none" stroke="currentColor" stroke-width="40" stroke-linecap="round" stroke-miterlimit="10" class="{{ $class }}">
            <line x1="88" y1="152" x2="424" y2="152" />
            <line x1="88" y1="256" x2="424" y2="256" />
            <line x1="88" y1="360" x2="424" y2="360" />
        </svg>
        @break

    @case('person-circle')
        <svg aria-hidden="true" viewBox="0 0 512 512" fill="none" stroke="currentColor" stroke-width="32" stroke-miterlimit="10" class="{{ $class }}">
            <path d="M258.9 48C141.92 46.42 46.42 141.92 48 258.9c1.56 112.19 92.91 203.54 205.1 205.1 117 1.6 212.48-93.9 210.88-210.88C462.44 140.91 371.09 49.56 258.9 48z" />
            <circle cx="256" cy="192" r="64" />
            <path d="M370.34 399.05C348.5 356.49 306.25 336 256 336s-92.5 20.49-114.34 63.05" stroke-linecap="round" />
        </svg>
        @break

    @case('cart-outline')
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" class="{{ $class }}">
            <circle cx="9" cy="20" r="1.5" />
            <circle cx="18" cy="20" r="1.5" />
            <path d="M2.5 4h2.6l2.3 11.2a1.6 1.6 0 0 0 1.6 1.3h8.9a1.6 1.6 0 0 0 1.55-1.2L21.2 8H6" />
        </svg>
        @break

    @case('moon')
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="{{ $class }}">
            <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79Z" />
        </svg>
        @break

    @case('sun')
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="{{ $class }}">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
        </svg>
        @break

    @case('catalog')
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" class="{{ $class }}">
            <path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H19v16H6.5A2.5 2.5 0 0 0 4 20.5v-16Z" />
            <path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20" />
            <path d="M8.5 7h6.5M8.5 11h6.5" />
        </svg>
        @break

    @case('book-open-fill')
        <svg aria-hidden="true" viewBox="0 0 256 256" fill="currentColor" class="{{ $class }}">
            <path d="M232 48h-72a40 40 0 0 0-32 16 40 40 0 0 0-32-16H24a8 8 0 0 0-8 8v144a8 8 0 0 0 8 8h72a24 24 0 0 1 24 24 8 8 0 0 0 16 0 24 24 0 0 1 24-24h72a8 8 0 0 0 8-8V56a8 8 0 0 0-8-8Zm-64 96h32a8 8 0 0 1 0 16h-32a8 8 0 0 1 0-16Zm0-32h32a8 8 0 0 1 0 16h-32a8 8 0 0 1 0-16Z" />
        </svg>
        @break

    @case('chart-line-up')
        <svg aria-hidden="true" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" class="{{ $class }}">
            <polyline points="224 208 32 208 32 48" />
            <polyline points="200 72 128 144 96 112 32 176" />
            <polyline points="200 112 200 72 160 72" />
        </svg>
        @break

    @case('adjustments')
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="{{ $class }}">
            <path d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75" />
        </svg>
        @break

    @case('book-open')
        <svg aria-hidden="true" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" class="{{ $class }}">
            <path d="M128 88a32 32 0 0 1 32-32h72v144h-72a32 32 0 0 0-32 32" />
            <path d="M24 200h72a32 32 0 0 1 32 32V88A32 32 0 0 0 96 56H24Z" />
            <line x1="168" y1="100" x2="200" y2="100" />
            <line x1="168" y1="132" x2="200" y2="132" />
        </svg>
        @break

    @case('laptop')
        <svg aria-hidden="true" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" class="{{ $class }}">
            <rect x="40" y="48" width="176" height="128" rx="16" />
            <path d="M24 176h208v16a16 16 0 0 1-16 16H40a16 16 0 0 1-16-16Z" />
        </svg>
        @break

    @case('video-camera')
        <svg aria-hidden="true" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" class="{{ $class }}">
            <rect x="24" y="60" width="160" height="136" rx="16" />
            <polygon points="184 112 240 80 240 176 184 144 184 112" />
        </svg>
        @break

    @case('map-pin')
        <svg aria-hidden="true" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" class="{{ $class }}">
            <circle cx="128" cy="104" r="32" />
            <path d="M208 104c0 72-80 128-80 128S48 176 48 104a80 80 0 0 1 160 0Z" />
            <line x1="56" y1="232" x2="200" y2="232" />
        </svg>
        @break

    @case('user-circle')
        <svg aria-hidden="true" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" class="{{ $class }}">
            <circle cx="128" cy="128" r="96" />
            <circle cx="128" cy="120" r="40" />
            <path d="M63.8 199.37a72 72 0 0 1 128.4 0" />
        </svg>
        @break

    @case('users')
        <svg aria-hidden="true" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" class="{{ $class }}">
            <circle cx="84" cy="108" r="44" />
            <path d="M16 196a76 76 0 0 1 136 0" />
            <path d="M162 66a44 44 0 1 1 16 84.9" />
            <path d="M196 156a76 76 0 0 1 44 40" />
        </svg>
        @break

    @case('calendar')
        <svg aria-hidden="true" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" class="{{ $class }}">
            <rect x="40" y="40" width="176" height="176" rx="12" />
            <line x1="176" y1="24" x2="176" y2="56" />
            <line x1="80" y1="24" x2="80" y2="56" />
            <line x1="40" y1="88" x2="216" y2="88" />
        </svg>
        @break

    @case('cart-simple')
        <svg aria-hidden="true" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" class="{{ $class }}">
            <circle cx="88" cy="216" r="16" fill="currentColor" stroke="none" />
            <circle cx="192" cy="216" r="16" fill="currentColor" stroke="none" />
            <path d="M16 32h24l29.8 134.1A16 16 0 0 0 85.4 178h108.9a16 16 0 0 0 15.5-12.1L232 76H48" />
        </svg>
        @break

    @case('check')
        <svg aria-hidden="true" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="24" stroke-linecap="round" stroke-linejoin="round" class="{{ $class }}">
            <polyline points="40 144 96 200 224 72" />
        </svg>
        @break

    @case('caret-left')
        <svg aria-hidden="true" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="24" stroke-linecap="round" stroke-linejoin="round" class="{{ $class }}">
            <polyline points="160 208 80 128 160 48" />
        </svg>
        @break

    @case('caret-right')
        <svg aria-hidden="true" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="24" stroke-linecap="round" stroke-linejoin="round" class="{{ $class }}">
            <polyline points="96 48 176 128 96 208" />
        </svg>
        @break

    @case('magnifying-glass')
        <svg aria-hidden="true" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" class="{{ $class }}">
            <circle cx="112" cy="112" r="76" />
            <line x1="165.7" y1="165.7" x2="224" y2="224" />
        </svg>
        @break

    @case('warning-circle')
        <svg aria-hidden="true" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" class="{{ $class }}">
            <circle cx="128" cy="128" r="96" />
            <line x1="128" y1="80" x2="128" y2="136" />
            <circle cx="128" cy="172" r="12" fill="currentColor" stroke="none" />
        </svg>
        @break

    @case('check-circle')
        <svg aria-hidden="true" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" class="{{ $class }}">
            <circle cx="128" cy="128" r="96" />
            <polyline points="88 136 112 160 168 104" />
        </svg>
        @break

    @case('user')
        <svg aria-hidden="true" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" class="{{ $class }}">
            <circle cx="128" cy="96" r="60" />
            <path d="M36 216c18-36 52-60 92-60s74 24 92 60" />
        </svg>
        @break

    @case('envelope')
        <svg aria-hidden="true" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" class="{{ $class }}">
            <rect x="32" y="56" width="192" height="144" rx="12" />
            <polyline points="224 64 128 140 32 64" />
        </svg>
        @break

    @case('paper-plane')
        <svg aria-hidden="true" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" class="{{ $class }}">
            <line x1="219.3" y1="36.7" x2="108" y2="148" />
            <path d="M221.3 44.3 158.9 221.7a8 8 0 0 1-14.9.5L108 148 33.8 112a8 8 0 0 1 .5-14.9L211.7 34.7a8 8 0 0 1 9.6 9.6Z" />
        </svg>
        @break

    @case('linkedin')
        <svg aria-hidden="true" viewBox="0 0 448 512" fill="currentColor" class="{{ $class }}">
            <path d="M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z" />
        </svg>
        @break

    @case('youtube')
        <svg aria-hidden="true" viewBox="0 0 576 512" fill="currentColor" class="{{ $class }}">
            <path d="M549.65 124.08c-6.28-23.65-24.79-42.28-48.28-48.6C458.78 64 288 64 288 64S117.22 64 74.63 75.48c-23.5 6.32-42 24.95-48.28 48.6-11.41 42.87-11.41 132.3-11.41 132.3s0 89.44 11.41 132.3c6.28 23.65 24.79 41.5 48.28 47.82C117.22 448 288 448 288 448s170.78 0 213.37-11.48c23.5-6.32 42-24.17 48.28-47.82 11.41-42.87 11.41-132.3 11.41-132.3s0-89.44-11.41-132.3zm-317.5 213.5V175.2l142.74 81.2-142.74 81.18z" />
        </svg>
        @break

    @case('instagram')
        <svg aria-hidden="true" viewBox="0 0 448 512" fill="currentColor" class="{{ $class }}">
            <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z" />
        </svg>
        @break

    @case('facebook')
        <svg aria-hidden="true" viewBox="0 0 320 512" fill="currentColor" class="{{ $class }}">
            <path d="M80 299.3V512h116V299.3h86.5l18-97.8H196v-34.6c0-51.7 20.3-71.5 72.7-71.5 16.3 0 29.4.4 37 1.2V7.9C291.4 4 256.4 0 236.2 0 129.3 0 80 50.5 80 159.4v42.1H14v97.8h66z" />
        </svg>
        @break
@endswitch
