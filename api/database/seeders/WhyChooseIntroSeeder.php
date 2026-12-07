<?php

namespace Database\Seeders;

use App\Models\AboutUs\WhyChooseIntro;
use Illuminate\Database\Seeder;

class WhyChooseIntroSeeder extends Seeder
{
    public function run(): void
    {
        WhyChooseIntro::updateOrCreate(
            ['key' => 'main'],
            [
                'eyebrow' => 'Why choose Brisbane Logistics',
                'title' => 'Our values, in practice.',
            ]
        );
    }
}
