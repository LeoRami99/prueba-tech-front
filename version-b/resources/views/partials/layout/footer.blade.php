<footer class="footer">
    <div class="footer__container">
        <div class="footer__grid">
            <div class="footer__brand-col">
                <a
                    href="#inicio"
                    aria-label="{{ $brandName['full'] }}"
                    class="footer__logo-link"
                >
                    @include('partials.ui.brand-logo', ['brandName' => $brandName])
                </a>

                <p class="footer__description">
                    Da oltre 75 anni punto di riferimento nella valutazione
                    psicologica, nella psicometria clinica e nella formazione
                    specialistica per professionisti.
                </p>

                {{-- Redes sociales (iconos accesibles) --}}
                <div class="footer__social">
                    <p class="footer__social-title">Seguici sui social</p>
                    <ul class="footer__social-list">
                        @foreach($socialLinks as $social)
                            <li>
                                <a
                                    href="{{ $social['href'] }}"
                                    aria-label="{{ $brandName['full'] }} su {{ $social['name'] }}"
                                    class="footer__social-link"
                                >
                                    @include('partials.ui.icon', ['name' => $social['platform'], 'class' => 'footer__social-svg'])
                                </a>
                            </li>
                        @endforeach
                    </ul>
                </div>
            </div>

            <div class="footer__groups">
                @foreach($footerGroups as $group)
                    <div class="footer__group">
                        <h2 class="footer__group-title">{{ $group['title'] }}</h2>
                        <ul class="footer__links">
                            @foreach($group['links'] as $link)
                                <li>
                                    <a
                                        href="{{ $link['href'] }}"
                                        @if(!empty($link['categoryFilter']))
                                            data-nav-category="{{ $link['categoryFilter'] }}"
                                        @endif
                                        class="footer__link"
                                    >
                                        {{ $link['label'] }}
                                    </a>
                                </li>
                            @endforeach
                        </ul>
                    </div>
                @endforeach
            </div>
        </div>

        <div class="footer__bottom">
            <p>© 2026 {{ $brandName['full'] }} S.r.l. Tutti i diritti riservati.</p>
            <p>Via Fra' Paolo Sarpi 7/A, 50136 Firenze · P.IVA 00421250481</p>
        </div>
    </div>
</footer>
