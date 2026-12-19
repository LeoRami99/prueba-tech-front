<?php

namespace App\Data;

final class NavbarData
{
    /**
     * @return array{line1: string, line2: string, full: string}
     */
    public static function brandName(): array
    {
        return [
            'line1' => 'Giunti',
            'line2' => 'Psychometrics',
            'full' => 'Giunti Psychometrics',
        ];
    }

    /**
     * @return list<array{label: string, href: string, categoryFilter?: string}>
     */
    public static function navItems(): array
    {
        return [
            [
                'label' => 'Test',
                'href' => '#catalogo',
                'categoryFilter' => 'Tutti',
            ],
            [
                'label' => 'Formazione',
                'href' => '#catalogo',
                'categoryFilter' => 'Formazione',
            ],
            [
                'label' => 'Risorse',
                'href' => '#catalogo',
                'categoryFilter' => 'Clinica e Neuropsicologia',
            ],
            [
                'label' => 'Contatti',
                'href' => '#contatti',
            ],
        ];
    }

    /**
     * @return array{label: string}
     */
    public static function headerAuthCta(): array
    {
        return [
            'label' => 'Accedi',
        ];
    }

    /**
     * @return list<array{title: string, links: list<array{label: string, href: string, categoryFilter?: string}>}>
     */
    public static function footerGroups(): array
    {
        return [
            [
                'title' => 'Catalogo',
                'links' => [
                    ['label' => 'Tutti i prodotti', 'href' => '#catalogo', 'categoryFilter' => 'Tutti'],
                    ['label' => 'Clinica e Neuropsicologia', 'href' => '#catalogo', 'categoryFilter' => 'Clinica e Neuropsicologia'],
                    ['label' => 'Scuola ed Età evolutiva', 'href' => '#catalogo', 'categoryFilter' => 'Scuola ed Età evolutiva'],
                    ['label' => 'Lavoro e Organizzazioni', 'href' => '#catalogo', 'categoryFilter' => 'Lavoro e Organizzazioni'],
                ],
            ],
            [
                'title' => 'Formazione e Servizi',
                'links' => [
                    ['label' => 'Corsi di formazione', 'href' => '#catalogo', 'categoryFilter' => 'Formazione'],
                    ['label' => 'Risorse per professionisti', 'href' => '#inicio'],
                    ['label' => 'Richiedi informazioni', 'href' => '#contatti'],
                ],
            ],
            [
                'title' => 'Informazioni',
                'links' => [
                    ['label' => 'Chi siamo', 'href' => '#inicio'],
                    ['label' => 'Privacy Policy', 'href' => '#contatti'],
                    ['label' => 'Termini e condizioni', 'href' => '#contatti'],
                ],
            ],
        ];
    }

    /**
     * @return list<array{name: string, href: string, platform: string}>
     */
    public static function socialLinks(): array
    {
        return [
            [
                'name' => 'LinkedIn',
                'href' => '#contatti',
                'platform' => 'linkedin',
            ],
            [
                'name' => 'YouTube',
                'href' => '#contatti',
                'platform' => 'youtube',
            ],
            [
                'name' => 'Instagram',
                'href' => '#contatti',
                'platform' => 'instagram',
            ],
            [
                'name' => 'Facebook',
                'href' => '#contatti',
                'platform' => 'facebook',
            ],
        ];
    }
}
