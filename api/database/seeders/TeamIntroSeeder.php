<?php

namespace Database\Seeders;

use App\Models\AboutUs\TeamIntro;
use Illuminate\Database\Seeder;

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
