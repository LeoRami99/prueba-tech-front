<?php

namespace App\Http\Controllers;

use App\Data\CatalogData;
use App\Data\NavbarData;
use App\Data\SeoData;
use App\Features\Catalog\Support\CatalogFormatter;
use Illuminate\Contracts\View\View;

class LandingController extends Controller
{
    public function __invoke(): View
    {
        $categories = CatalogData::categories();
        $rawProducts = CatalogData::products();

        $products = array_map(
            static fn (array $product): array => CatalogFormatter::enrichProduct($product),
            $rawProducts
        );

        $countsByCategory = array_fill_keys($categories, 0);
        foreach ($products as $product) {
            $category = (string) $product['category'];
            if (array_key_exists($category, $countsByCategory)) {
                $countsByCategory[$category]++;
            }
        }

        return view('pages.landing', [
            'seo' => SeoData::config(),
            'siteUrl' => SeoData::siteUrl(),
            'structuredData' => SeoData::structuredData($rawProducts),
            'brandName' => NavbarData::brandName(),
            'navItems' => NavbarData::navItems(),
            'headerAuthCta' => NavbarData::headerAuthCta(),
            'footerGroups' => NavbarData::footerGroups(),
            'socialLinks' => NavbarData::socialLinks(),
            'categories' => $categories,
            'products' => $products,
            'countsByCategory' => $countsByCategory,
        ]);
    }
}
