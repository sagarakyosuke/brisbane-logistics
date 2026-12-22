<?php

namespace Database\Seeders;

use App\Models\AboutUs\SeeTheTeamIntro;
use Illuminate\Database\Seeder;

class SeeTheTeamIntroSeeder extends Seeder
{
    public function run(): void
    {
        SeeTheTeamIntro::updateOrCreate(
            ['key' => 'main'],
            [
                'eyebrow' => 'See the team at work',
                'title' => 'A closer look at our people and operations.',
            ]
        );
    }
}
