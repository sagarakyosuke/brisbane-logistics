<?php

namespace Database\Seeders;

use App\Models\AboutUs\Overview;
use Illuminate\Database\Seeder;

class OverviewSeeder extends Seeder
{
    public function run(): void
    {
        $overviews = [
            [
                'key' => 'main',
                'eyebrow' => 'Tailored warehousing and 3PL solutions',
                'title' => 'A partner that understands your business.',
                'description' => 'Every business is different. Our team works with you to understand your products, volumes and delivery requirements, then builds an arrangement that fits. From short-term needs to long-term growth, we provide flexible warehousing and 3PL services in Brisbane and South East Queensland.',
                'cta_label' => 'Explore our services',
                'cta_path' => '/services',
                'image' => 'about-us/warehouse-interior-a1.jpg',
                'image_alt' => 'Inside the Brisbane Logistics warehouse',
            ],
            [
                'key' => 'flexible-warehousing',
                'eyebrow' => 'Flexible storage solutions',
                'title' => 'Space that grows with your business.',
                'description' => 'Whether you need additional storage during busy periods or a long-term warehousing partner, our flexible solutions help you manage inventory, improve operations and respond to changing business demands.',
                'cta_label' => 'Discover our warehousing',
                'cta_path' => '/services/warehousing',
                'image' => 'about-us/warehouse-interior-a1.jpg',
                'image_alt' => 'Warehouse storage and racking facilities',
            ],
            [
                'key' => 'reliable-logistics',
                'eyebrow' => 'Reliable logistics partnerships',
                'title' => 'Your operations, supported at every step.',
                'description' => 'From receiving and storing goods to preparing orders for dispatch, our team provides practical support that keeps your supply chain moving and gives you confidence in your daily operations.',
                'cta_label' => 'Talk to our team',
                'cta_path' => '/contact-us',
                'image' => 'about-us/warehouse-interior-a1.jpg',
                'image_alt' => 'Brisbane Logistics warehouse operations',
            ],
        ];

        foreach ($overviews as $overview) {
            Overview::updateOrCreate(
                ['key' => $overview['key']],
                $overview
            );
        }
    }
}
