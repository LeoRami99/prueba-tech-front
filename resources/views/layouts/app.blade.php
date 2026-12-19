<!DOCTYPE html>
<html lang="it" class="page-root">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" media="(prefers-color-scheme: light)" content="#EFF6FF">
    <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#050B14">

    <title>@yield('title', $seo['defaultTitle'])</title>
    <meta name="description" content="@yield('description', $seo['description'])">
    <meta name="application-name" content="{{ $seo['siteName'] }}">
    <meta name="keywords" content="{{ implode(', ', $seo['keywords']) }}">
    <meta name="author" content="{{ $seo['siteName'] }}">
    <meta name="robots" content="index, follow">
    <link rel="canonical" href="{{ $siteUrl }}/">
    <link rel="alternate" hreflang="it-IT" href="{{ $siteUrl }}/">
    <link rel="icon" href="{{ asset('favicon.ico') }}">

    {{-- Open Graph --}}
    <meta property="og:type" content="website">
    <meta property="og:locale" content="{{ $seo['locale'] }}">
    <meta property="og:url" content="{{ $siteUrl }}/">
    <meta property="og:site_name" content="{{ $seo['siteName'] }}">
    <meta property="og:title" content="@yield('title', $seo['defaultTitle'])">
    <meta property="og:description" content="@yield('description', $seo['description'])">
    <meta property="og:image" content="{{ asset('1200X630.png') }}">

    {{-- Twitter --}}
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="@yield('title', $seo['defaultTitle'])">
    <meta name="twitter:description" content="{{ $seo['shortDescription'] }}">
    <meta name="twitter:site" content="{{ $seo['twitterHandle'] }}">
    <meta name="twitter:creator" content="{{ $seo['twitterHandle'] }}">

    {{-- Tipografía idéntica a Versione A: Plus Jakarta Sans + Geist Mono --}}
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">

    {{-- Inicialización sincrónica del tema (evita FOUC entre modo claro y oscuro) --}}
    <script>
        (function(){try{var s=localStorage.getItem("theme");var d=window.matchMedia("(prefers-color-scheme: dark)").matches;var t=s==="dark"||s==="light"?s:(d?"dark":"light");document.documentElement.setAttribute("data-theme",t);document.documentElement.style.colorScheme=t;}catch(e){}})();
    </script>

    {{-- Hoja de estilos compilada con Gulp + Stylus (arquitectura BEM) --}}
    <link rel="stylesheet" href="{{ asset('assets/css/app.css') }}">

    @stack('head')
</head>
<body class="page-body">
    <a href="#main-content" class="skip-link">
        Salta al contenuto principale
    </a>

    @stack('structured-data')

    <div class="page-shell">
        @yield('header')

        <main class="page-shell__main" id="main-content" tabindex="-1">
            @yield('content')
        </main>

        @yield('footer')
    </div>

    {{-- Bundle compilado con Gulp: jQuery + módulos interactivos feature-based --}}
    <script src="{{ asset('assets/js/jquery.min.js') }}"></script>
    <script src="{{ asset('assets/js/app.js') }}"></script>
    @stack('scripts')
</body>
</html>
