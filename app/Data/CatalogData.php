<?php

namespace App\Data;

final class CatalogData
{
    /**
     * Categorías principales del catálogo (mínimo 3 requeridas; 4 alineadas con Versione A).
     *
     * @return list<string>
     */
    public static function categories(): array
    {
        return [
            'Clinica e Neuropsicologia',
            'Scuola ed Età evolutiva',
            'Lavoro e Organizzazioni',
            'Formazione',
        ];
    }

    /**
     * Catálogo ficticio de 12 productos (tests psicológicos y cursos de formación).
     *
     * @return list<array<string, mixed>>
     */
    public static function products(): array
    {
        return [
            [
                'id' => '1',
                'name' => 'Profilo Cognitivo Adulti',
                'category' => 'Clinica e Neuropsicologia',
                'type' => 'test',
                'format' => 'Cartaceo',
                'author' => 'Dott.ssa Giulia Moretti',
                'ageRange' => '18-65',
                'description' => "Batteria completa per l'esame delle funzioni esecutive, memoria di lavoro e velocità di elaborazione in ambito clinico.",
                'image' => [
                    'src' => 'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=900&q=80',
                    'alt' => 'Manuale cartaceo aperto per il test Profilo Cognitivo Adulti',
                ],
                'originalPrice' => 189,
                'discountedPrice' => 149,
            ],
            [
                'id' => '2',
                'name' => 'Scala del Benessere Emotivo',
                'category' => 'Clinica e Neuropsicologia',
                'type' => 'test',
                'format' => 'Digitale',
                'author' => 'Dott. Marco Rinaldi',
                'ageRange' => '16-75',
                'description' => 'Questionario autosomministrato con scoring digitale immediato per la valutazione della regolazione affettiva e resilienza.',
                'image' => [
                    'src' => 'https://images.unsplash.com/photo-1573497620053-ea5300f94f21?auto=format&fit=crop&w=900&q=80',
                    'alt' => 'Colloquio psicologico con tablet per la Scala del Benessere Emotivo',
                ],
                'originalPrice' => 124,
                'discountedPrice' => 98,
            ],
            [
                'id' => '3',
                'name' => 'Memoria e Attenzione Senior',
                'category' => 'Clinica e Neuropsicologia',
                'type' => 'test',
                'format' => 'Cartaceo',
                'author' => 'Dott.ssa Elena Greco',
                'ageRange' => '60-90',
                'description' => "Protocollo standardizzato per lo screening neuropsicologico dell'invecchiamento cognitivo e della memoria episodica.",
                'image' => [
                    'src' => 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=900&q=80',
                    'alt' => 'Materiali di valutazione per il test Memoria e Attenzione Senior',
                ],
                'originalPrice' => 245,
                'discountedPrice' => 195,
            ],
            [
                'id' => '4',
                'name' => 'Osservazione delle Abilità di Lettura',
                'category' => 'Scuola ed Età evolutiva',
                'type' => 'test',
                'format' => 'Cartaceo',
                'author' => 'Dott.ssa Sara Conti',
                'ageRange' => '6-11',
                'description' => 'Prove graduate di decodifica, rapidità e comprensione del testo per la scuola primaria con norme nazionali aggiornate.',
                'image' => [
                    'src' => 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80',
                    'alt' => 'Bambino impegnato in attività di lettura a scuola',
                ],
                'originalPrice' => 118,
                'discountedPrice' => 94,
            ],
            [
                'id' => '5',
                'name' => 'Questionario delle Competenze Sociali',
                'category' => 'Scuola ed Età evolutiva',
                'type' => 'test',
                'format' => 'Digitale',
                'author' => 'Dott. Luca Ferri',
                'ageRange' => '8-14',
                'description' => 'Strumento multi-informant per genitori e insegnanti volto a rilevare empatia, cooperazione e adattamento relazionale.',
                'image' => [
                    'src' => 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80',
                    'alt' => "Studenti in aula durante un'attività collaborativa",
                ],
                'originalPrice' => 86,
                'discountedPrice' => 69,
            ],
            [
                'id' => '6',
                'name' => 'Primi Passi nel Calcolo',
                'category' => 'Scuola ed Età evolutiva',
                'type' => 'test',
                'format' => 'Cartaceo',
                'author' => 'Dott.ssa Anna Bianchi',
                'ageRange' => '5-8',
                'description' => 'Batteria illustrata per valutare il senso del numero, il calcolo a mente e i prerequisiti logico-matematici.',
                'image' => [
                    'src' => 'https://images.unsplash.com/photo-1596495578065-6e0763fa1178?auto=format&fit=crop&w=900&q=80',
                    'alt' => 'Strumenti didattici per la valutazione del calcolo nei bambini',
                ],
                'originalPrice' => 98,
                'discountedPrice' => 79,
            ],
            [
                'id' => '7',
                'name' => 'Inventario delle Competenze Manageriali',
                'category' => 'Lavoro e Organizzazioni',
                'type' => 'test',
                'format' => 'Digitale',
                'author' => 'Prof. Alessandro Villa',
                'ageRange' => '22-65',
                'description' => 'Assessment digitale per processi di selezione e sviluppo organizzativo: leadership, problem solving e gestione del team.',
                'image' => [
                    'src' => 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80',
                    'alt' => 'Team aziendale durante una sessione di assessment organizzativo',
                ],
                'originalPrice' => 340,
                'discountedPrice' => 275,
            ],
            [
                'id' => '8',
                'name' => 'Sistema Integrato di Valutazione Potenziale HR',
                'category' => 'Lavoro e Organizzazioni',
                'type' => 'test',
                'format' => 'Digitale',
                'author' => 'Dott. Matteo Lombardo',
                'ageRange' => '20-65',
                'description' => 'Suite completa con report narrativi automatizzati e licenza annuale multi-utente per dipartimenti HR e società di consulenza.',
                'image' => [
                    'src' => 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80',
                    'alt' => 'Analisi di report psicometrici su computer in ambito HR',
                ],
                'originalPrice' => 1250,
                'discountedPrice' => 990,
            ],
            [
                'id' => '9',
                'name' => 'Valutazione Neuropsicologica: Strumenti e Metodi',
                'category' => 'Formazione',
                'type' => 'course',
                'format' => 'Corso online',
                'instructor' => 'Dott.ssa Chiara Romano',
                'startDate' => '2026-09-15',
                'description' => 'Percorso intensivo con casi clinici reali, supervisione sulla stesura del referto neuropsicologico e crediti ECM.',
                'image' => [
                    'src' => 'https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b?auto=format&fit=crop&w=900&q=80',
                    'alt' => 'Sessione di formazione online di neuropsicologia clinica',
                ],
                'originalPrice' => 290,
                'discountedPrice' => 229,
            ],
            [
                'id' => '10',
                'name' => 'Strategie Inclusive per la Classe',
                'category' => 'Formazione',
                'type' => 'course',
                'format' => 'Corso online',
                'instructor' => 'Prof.ssa Martina Serra',
                'startDate' => '2026-10-08',
                'description' => 'Strumenti operativi per la progettazione di piani didattici personalizzati e potenziamento metacognitivo a scuola.',
                'image' => [
                    'src' => 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=900&q=80',
                    'alt' => 'Docente durante un seminario sulle strategie didattiche inclusive',
                ],
                'originalPrice' => 159,
                'discountedPrice' => 119,
            ],
            [
                'id' => '11',
                'name' => 'Laboratorio di Psicologia dell’Età Evolutiva',
                'category' => 'Formazione',
                'type' => 'course',
                'format' => 'In presenza',
                'instructor' => 'Dott. Davide Esposito',
                'startDate' => '2026-11-12',
                'description' => 'Due giornate pratiche a Firenze dedicate alla somministrazione guidata, siglatura e interpretazione di profili evolutivi.',
                'image' => [
                    'src' => 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=900&q=80',
                    'alt' => 'Aula di formazione in presenza per professionisti della psicologia',
                ],
                'originalPrice' => 420,
                'discountedPrice' => 339,
            ],
            [
                'id' => '12',
                'name' => 'Master Esecutivo in Psicodiagnostica Clinica',
                'category' => 'Formazione',
                'type' => 'course',
                'format' => 'In presenza',
                'instructor' => 'Dott.ssa Valentina Neri',
                'startDate' => '2026-12-03',
                'description' => 'Programma specialistico annuale con esercitazioni supervisionate, kit diagnostici inclusi e attestato finale.',
                'image' => [
                    'src' => 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80',
                    'alt' => 'Partecipanti al Master Esecutivo in Psicodiagnostica Clinica',
                ],
                'originalPrice' => 1480,
                'discountedPrice' => 1190,
            ],
        ];
    }
}
