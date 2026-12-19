<?php

namespace App\Data;

final class SeoData
{
    public static function siteUrl(): string
    {
        return rtrim((string) config('app.site_url', 'https://catalogo.giuntipsy.it'), '/');
    }

    /**
     * @return array<string, mixed>
     */
    public static function config(): array
    {
        return [
            'siteName' => 'Giunti Psychometrics Italia',
            'defaultTitle' => 'Giunti Psychometrics Italia | Test Psicologici e Formazione',
            'description' => 'Catalogo ufficiale simulato di test psicologici validati, strumenti psicometrici digitali e corsi di formazione per psicologi, neuropsicologi, scuole e dipartimenti HR.',
            'shortDescription' => 'Test psicologici validati e corsi di formazione specialistica per professionisti in Italia.',
            'locale' => 'it_IT',
            'twitterHandle' => '@giuntipsy',
            'email' => 'info@giuntipsy.it',
            'lastModified' => '2026-12-19',
            'keywords' => [
                'Giunti Psychometrics',
                'test psicologici',
                'psicometria',
                'valutazione neuropsicologica',
                'corsi di formazione psicologia',
                'età evolutiva',
                'valutazione cognitiva',
                'assessment HR',
                'test clinici Italia',
            ],
        ];
    }

    /**
     * Genera el grafo JSON-LD Schema.org idéntico a Versione A.
     *
     * @param  list<array<string, mixed>>  $products
     * @return array<string, mixed>
     */
    public static function structuredData(array $products): array
    {
        $siteUrl = self::siteUrl();
        $seo = self::config();

        $itemListElement = [];
        foreach ($products as $index => $product) {
            $isCourse = ($product['type'] ?? '') === 'course';
            $price = number_format((float) $product['discountedPrice'], 2, '.', '');

            $itemListElement[] = [
                '@type' => 'ListItem',
                'position' => $index + 1,
                'item' => $isCourse
                    ? [
                        '@type' => 'Course',
                        'name' => $product['name'],
                        'description' => $product['description'],
                        'image' => $product['image']['src'],
                        'provider' => ['@id' => "{$siteUrl}/#organization"],
                        'offers' => [
                            '@type' => 'Offer',
                            'priceCurrency' => 'EUR',
                            'price' => $price,
                            'availability' => 'https://schema.org/InStock',
                        ],
                    ]
                    : [
                        '@type' => 'Product',
                        'name' => $product['name'],
                        'description' => $product['description'],
                        'category' => $product['category'],
                        'image' => $product['image']['src'],
                        'brand' => ['@id' => "{$siteUrl}/#organization"],
                        'offers' => [
                            '@type' => 'Offer',
                            'priceCurrency' => 'EUR',
                            'price' => $price,
                            'availability' => 'https://schema.org/InStock',
                        ],
                    ],
            ];
        }

        return [
            '@context' => 'https://schema.org',
            '@graph' => [
                [
                    '@type' => 'Organization',
                    '@id' => "{$siteUrl}/#organization",
                    'name' => $seo['siteName'],
                    'url' => $siteUrl,
                    'email' => $seo['email'],
                    'address' => [
                        '@type' => 'PostalAddress',
                        'streetAddress' => "Via Fra' Paolo Sarpi 7/A",
                        'addressLocality' => 'Firenze',
                        'postalCode' => '50136',
                        'addressCountry' => 'IT',
                    ],
                ],
                [
                    '@type' => 'WebSite',
                    '@id' => "{$siteUrl}/#website",
                    'url' => $siteUrl,
                    'name' => $seo['siteName'],
                    'inLanguage' => 'it-IT',
                    'description' => $seo['description'],
                    'publisher' => ['@id' => "{$siteUrl}/#organization"],
                ],
                [
                    '@type' => 'ItemList',
                    '@id' => "{$siteUrl}/#catalogo",
                    'name' => 'Catalogo Test Psicologici e Corsi di Formazione',
                    'numberOfItems' => count($products),
                    'itemListElement' => $itemListElement,
                ],
            ],
        ];
    }
}
