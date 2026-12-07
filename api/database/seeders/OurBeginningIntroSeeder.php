<?php

namespace Database\Seeders;

use App\Models\AboutUs\OurBeginningIntro;
use Illuminate\Database\Seeder;

class OurBeginningIntroSeeder extends Seeder
{
    public function run(): void
    {
        OurBeginningIntro::updateOrCreate(
            ['key' => 'main'],
            [
                'eyebrow' => 'Our beginnings',
                'title' => 'Where it began.',
                'description1' => 'Brisbane Logistics was founded to deliver practical, people-focused 3PL solutions for Australian businesses.',
                'description2' => "Our story is one of steady growth, strong partnerships and a commitment to looking after our clients' stock as if it were our own.",
                'badge' => 'Founding details to be confirmed',
            ]
        );
    }
}
