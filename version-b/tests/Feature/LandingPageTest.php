<?php

namespace Tests\Feature;

use Tests\TestCase;

class LandingPageTest extends TestCase
{
    public function test_landing_page_renders_catalog_and_sections(): void
    {
        $response = $this->get('/');

        $response->assertStatus(200);
        $response->assertSee('Test psicologici e corsi di formazione');
        $response->assertSee('Esplora il catalogo');
        $response->assertSee('Catalogo Test e Formazione');
        $response->assertSee('Clinica e Neuropsicologia');
        $response->assertSee('Scuola ed Età evolutiva');
        $response->assertSee('Lavoro e Organizzazioni');
        $response->assertSee('Formazione');
        $response->assertSee('Profilo Cognitivo Adulti');
        $response->assertSee('1.250,00');
        $response->assertSee('Contattaci');
    }
}
