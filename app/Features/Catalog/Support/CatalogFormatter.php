<?php

namespace App\Features\Catalog\Support;

final class CatalogFormatter
{
    /** @var list<string> */
    private const ITALIAN_MONTHS = [
        'gennaio',
        'febbraio',
        'marzo',
        'aprile',
        'maggio',
        'giugno',
        'luglio',
        'agosto',
        'settembre',
        'ottobre',
        'novembre',
        'dicembre',
    ];

    /**
     * Formatea un importe en euros con convención italiana determinista (ej. 1.250,00 €).
     */
    public static function formatEuroIT(float|int $amount): string
    {
        $clamped = max(0.0, (float) $amount);

        return number_format($clamped, 2, ',', '.')."\u{00A0}€";
    }

    /**
     * Formatea una fecha ISO (YYYY-MM-DD) en italiano (ej. 15 settembre 2026).
     */
    public static function formatItalianDate(string $isoDate): string
    {
        $parts = explode('-', $isoDate);
        if (count($parts) !== 3) {
            return $isoDate;
        }

        $year = (int) $parts[0];
        $monthIndex = (int) $parts[1] - 1;
        $day = (int) $parts[2];

        $monthName = self::ITALIAN_MONTHS[$monthIndex] ?? null;
        if ($year <= 0 || $day <= 0 || $monthName === null) {
            return $isoDate;
        }

        return "{$day} {$monthName} {$year}";
    }

    /**
     * Calcula el porcentaje entero de ahorro entre precio original y precio con descuento.
     */
    public static function getDiscountPercentage(float|int $originalPrice, float|int $discountedPrice): int
    {
        if ($originalPrice <= 0 || $discountedPrice >= $originalPrice) {
            return 0;
        }

        return (int) round((($originalPrice - $discountedPrice) / $originalPrice) * 100);
    }

    /**
     * Normaliza cadenas para búsqueda insensible a mayúsculas y tildes (ej. "eta" encuentra "Età").
     */
    public static function normalizeSearchText(string $value): string
    {
        $map = [
            'À' => 'a', 'Á' => 'a', 'Â' => 'a', 'Ã' => 'a', 'Ä' => 'a', 'Å' => 'a',
            'à' => 'a', 'á' => 'a', 'â' => 'a', 'ã' => 'a', 'ä' => 'a', 'å' => 'a',
            'È' => 'e', 'É' => 'e', 'Ê' => 'e', 'Ë' => 'e',
            'è' => 'e', 'é' => 'e', 'ê' => 'e', 'ë' => 'e',
            'Ì' => 'i', 'Í' => 'i', 'Î' => 'i', 'Ï' => 'i',
            'ì' => 'i', 'í' => 'i', 'î' => 'i', 'ï' => 'i',
            'Ò' => 'o', 'Ó' => 'o', 'Ô' => 'o', 'Õ' => 'o', 'Ö' => 'o',
            'ò' => 'o', 'ó' => 'o', 'ô' => 'o', 'õ' => 'o', 'ö' => 'o',
            'Ù' => 'u', 'Ú' => 'u', 'Û' => 'u', 'Ü' => 'u',
            'ù' => 'u', 'ú' => 'u', 'û' => 'u', 'ü' => 'u',
            'Ç' => 'c', 'ç' => 'c', 'Ñ' => 'n', 'ñ' => 'n',
        ];

        $replaced = strtr($value, $map);

        return trim(mb_strtolower($replaced, 'UTF-8'));
    }

    /**
     * Enriquece un producto con valores formateados y metadatos de presentación BEM.
     *
     * @param  array<string, mixed>  $product
     * @return array<string, mixed>
     */
    public static function enrichProduct(array $product): array
    {
        $formatMeta = match ($product['format']) {
            'Cartaceo' => ['modifier' => 'cartaceo', 'icon' => 'book-open'],
            'Digitale' => ['modifier' => 'digitale', 'icon' => 'laptop'],
            'Corso online' => ['modifier' => 'online', 'icon' => 'video-camera'],
            'In presenza' => ['modifier' => 'presenza', 'icon' => 'map-pin'],
            default => ['modifier' => 'cartaceo', 'icon' => 'book-open'],
        };

        $isTest = ($product['type'] ?? '') === 'test';
        $startDate = (string) ($product['startDate'] ?? '');

        return array_merge($product, [
            'formattedOriginalPrice' => self::formatEuroIT((float) $product['originalPrice']),
            'formattedDiscountedPrice' => self::formatEuroIT((float) $product['discountedPrice']),
            'discountPercent' => self::getDiscountPercentage(
                (float) $product['originalPrice'],
                (float) $product['discountedPrice']
            ),
            'formattedStartDate' => $startDate !== '' ? self::formatItalianDate($startDate) : '',
            'normalizedName' => self::normalizeSearchText((string) $product['name']),
            'formatModifier' => $formatMeta['modifier'],
            'formatIcon' => $formatMeta['icon'],
            'personLabel' => $isTest ? 'Autore' : 'Docente',
            'personName' => $isTest ? ($product['author'] ?? '') : ($product['instructor'] ?? ''),
        ]);
    }
}
