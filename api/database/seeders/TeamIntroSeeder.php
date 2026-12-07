<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\AboutUs\TeamIntro;

class TeamIntroSeeder extends Seeder
{
    public function run(): void
    {
        TeamIntro::updateOrCreate(
            ['key' => 'main'],
            [
                'eyebrow' => 'Meet our team',
                'title' => 'Meet your Brisbane Logistics team.',
            ]
        );
    }
}