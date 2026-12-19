@extends('layouts.app')

@section('title', $seo['defaultTitle'])
@section('description', $seo['description'])

@push('structured-data')
    <script type="application/ld+json">{!! json_encode($structuredData, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) !!}</script>
@endpush

@section('header')
    @include('partials.layout.header', [
        'brandName' => $brandName,
        'navItems' => $navItems,
        'headerAuthCta' => $headerAuthCta,
    ])
@endsection

@section('content')
    @include('partials.layout.hero')

    @include('features.catalog.catalog-section', [
        'categories' => $categories,
        'products' => $products,
        'countsByCategory' => $countsByCategory,
    ])

    @include('features.contact.form-section')
@endsection

@section('footer')
    @include('partials.layout.footer', [
        'brandName' => $brandName,
        'footerGroups' => $footerGroups,
        'socialLinks' => $socialLinks,
    ])
@endsection
