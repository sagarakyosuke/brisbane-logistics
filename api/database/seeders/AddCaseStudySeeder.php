<?php

namespace Database\Seeders;

use App\Models\CaseStudies\CaseStudy;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class AddCaseStudySeeder extends Seeder
{
    public function run(): void
    {
        DB::transaction(function () {
            /*
             * 1. Main Case Study
             */

            $study = CaseStudy::updateOrCreate(
                ['key' => 'warehousing-success'],
                [
                    'tag' => 'Case Study',
                    'category' => 'Warehousing',
                    'title' => 'A better warehousing solution.',
                    'description' => 'How Brisbane Logistics helped a client improve its storage operations.',
                    'main_image' => 'case-studies/warehousing-main.jpg',
                    'top_right_image' => 'case-studies/warehousing-top.jpg',
                    'bottom_right_image' => 'case-studies/warehousing-bottom.jpg',
                    'status' => 'published',
                    'icon_key' => null,
                    'image' => null,
                    'path' => '/case-studies/warehousing-success',
                ]
            );

            /*
             * 2. Case Study Points
             */

            $study->points()->delete();

            $study->points()->createMany([
                [
                    'label' => 'Challenge',
                    'desc' => 'The client needed additional storage capacity and better inventory organization.',
                    'icon_key' => 'description',
                ],
                [
                    'label' => 'Approach',
                    'desc' => 'We provided a flexible warehousing solution with organized stock management.',
                    'icon_key' => 'light_mode',
                ],
                [
                    'label' => 'Result',
                    'desc' => 'The client gained more efficient storage operations and improved stock visibility.',
                    'icon_key' => 'check_circle',
                ],
            ]);

            /*
             * 3. Detailed Case Study Result
             */

            $study->result()->updateOrCreate(
                [
                    'case_study_id' => $study->id,
                ],
                [
                    'challenge_title' => 'The challenge',

                    'challenge_description' =>
                        'The client needed additional warehouse capacity and a more organized way to manage inventory.',

                    'response_title' => 'Our response',

                    'response_steps' => [
                        [
                            'title' => 'Storage planning',
                            'desc' => 'We assessed the client’s storage requirements and available warehouse capacity.',
                        ],
                        [
                            'title' => 'Inventory organization',
                            'desc' => 'Stock was organized to improve accessibility and inventory management.',
                        ],
                        [
                            'title' => 'Ongoing support',
                            'desc' => 'We provided warehousing support based on the client’s operational needs.',
                        ],
                    ],

                    'result_eyebrow' => 'The result',

                    'result_icon_key' => 'check_circle',

                    'result_title' => 'Improved warehousing',

                    'result_subtitle' =>
                        'A more organized and flexible storage operation.',

                    'result_points' => [
                        'Improved stock organization.',
                        'More efficient inventory management.',
                    ],
                ]
            );
        });
    }
}
