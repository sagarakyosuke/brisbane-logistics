<?php

namespace Database\Seeders;

use App\Models\AboutUs\KeyMomentIntro;
use Illuminate\Database\Seeder;

class KeyMomentIntroSeeder extends Seeder
{
    public function run(): void
    {
        KeyMomentIntro::updateOrCreate(
            ['key' => 'main'],
            [
                'eyebrow' => 'Key moments',
                'title' => 'The moments that shaped the business.',
                'subtitle' => 'A timeline of important milestones in the Brisbane Logistics story.',
            ]
        );
    }
}
