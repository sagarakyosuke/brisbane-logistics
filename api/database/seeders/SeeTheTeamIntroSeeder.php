<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\AboutUs\SeeTheTeamIntro;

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