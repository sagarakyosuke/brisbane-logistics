<?php

namespace Database\Seeders;

use App\Models\AboutUs\WhatWeHandleIntro;
use Illuminate\Database\Seeder;

class WhatWeHandleIntroSeeder extends Seeder
{
    public function run(): void
    {
        WhatWeHandleIntro::updateOrCreate(
            ['key' => 'main'],
            [
                'eyebrow' => 'What we handle',
                'title' => 'From goods arriving to orders going out.',
            ]
        );
    }
}
