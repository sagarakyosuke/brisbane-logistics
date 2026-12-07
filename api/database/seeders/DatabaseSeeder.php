<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    public function run(): void
    {
        /* =====================================================================
         * Seed Configuration
         * Toggle true/false to choose which seeders run.
         * ===================================================================== */

        $seedUser                    = false;
        $seedCaseStudies             = false;
        $seedCaseStudyResults        = false;
        $seedArticles                = false;
        $seedCompanyUpdates          = false;
        $seedGuideTips               = false;
        $seedBrowseTopics            = false;
        $seedPracticalGuides         = false;
        $seedFaqs                    = false;
        $seedUsefulGuides            = false;
        $seedOverview                = false;
        $seedWhatWeHandleIntroSeeder = false;
        $seedWhatWeHandleSeeder      = false;
        $seedWhyChooseIntroSeeder    = false;
        $seedWhyChooseSeeder         = false;
        $seedOurPerspective          = false;
        $seedOurBeginningIntroSeeder = false;
        $seedOurBeginnings           = false;
        $seedKeyMomentIntroSeeder    = false;
        $seedKeyMoments              = false;
        $seedTeamIntroSeeder         = false;
        $seedTeamMembers             = false;
        $seedSeeTheTeamIntroSeeder   = false;
        $seedTeamVideos              = false;
        $seedWarehouseGalleries      = false;
        $seedWarehouseDetails        = false;

        /* =====================================================================
         * Fresh Seeder
         * ===================================================================== */

        // $seedUser                    = true;
        // $seedCaseStudies             = true;
        // $seedCaseStudyResults        = true;
        // $seedArticles                = true;
        // $seedCompanyUpdates          = true;
        // $seedGuideTips               = true;
        // $seedBrowseTopics            = true;
        // $seedPracticalGuides         = true;
        // $seedFaqs                    = true;
        // $seedUsefulGuides            = true;
        // $seedOverview                = true;
        // $seedWhatWeHandleIntroSeeder = true;
        // $seedWhatWeHandleSeeder      = true;
        // $seedWhyChooseIntroSeeder    = true;
        // $seedWhyChooseSeeder         = true;
        // $seedOurPerspective          = true;
        // $seedOurBeginningIntroSeeder = true;
        // $seedOurBeginnings           = true;
        // $seedKeyMomentIntroSeeder    = true;
        // $seedKeyMoments              = true;
        // $seedTeamIntroSeeder         = true;
        // $seedTeamMembers             = true;
        // $seedSeeTheTeamIntroSeeder   = true;
        // $seedTeamVideos              = true;
        // $seedWarehouseGalleries      = true;
        // $seedWarehouseDetails        = true;

        /* =====================================================================
         * Execution
         * ===================================================================== */

        if ($seedUser) {
            $this->call(UserSeeder::class);
        }

        if ($seedCaseStudies) {
            $this->call(CaseStudiesSectionSeeder::class);
        }

        if ($seedCaseStudyResults) {
            $this->call(CaseStudyResultSeeder::class);
        }

        if ($seedArticles) {
            $this->call(ArticleSeeder::class);
        }

        if ($seedCompanyUpdates) {
            $this->call(CompanyUpdatesSeeder::class);
        }

        if ($seedGuideTips) {
            $this->call(GuideTipsSeeder::class);
        }

        if ($seedBrowseTopics) {
            $this->call(BrowseTopicSeeder::class);
        }

        if ($seedPracticalGuides) {
            $this->call(PracticalGuidesSeeder::class);
        }

        if ($seedFaqs) {
            $this->call(FaqSeeder::class);
        }

        if ($seedUsefulGuides) {
            $this->call(UsefulGuideSeeder::class);
        }

        if ($seedOverview) {
            $this->call(OverviewSeeder::class);
        }

        if ($seedWhatWeHandleIntroSeeder) {
            $this->call(WhatWeHandleIntroSeeder::class);
        }

        if ($seedWhatWeHandleSeeder) {
            $this->call(WhatWeHandleSeeder::class);
        }

        if ($seedWhyChooseIntroSeeder) {
            $this->call(WhyChooseIntroSeeder::class);
        }

        if ($seedWhyChooseSeeder) {
            $this->call(WhyChooseSeeder::class);
        }

        if ($seedOurPerspective) {
            $this->call(OurPerspectiveSeeder::class);
        }

        if ($seedOurBeginningIntroSeeder) {
            $this->call(OurBeginningIntroSeeder::class);
        }

        if ($seedOurBeginnings) {
            $this->call(OurBeginningSeeder::class);
        }

        if ($seedKeyMomentIntroSeeder) {
            $this->call(KeyMomentIntroSeeder::class);
        }

        if ($seedKeyMoments) {
            $this->call(KeyMomentSeeder::class);
        }

        if ($seedTeamIntroSeeder) {
            $this->call(TeamIntroSeeder::class);
        }

        if ($seedTeamMembers) {
            $this->call(TeamMemberSeeder::class);
        }

        if ($seedSeeTheTeamIntroSeeder) {
            $this->call(SeeTheTeamIntroSeeder::class);
        }

        if ($seedTeamVideos) {
            $this->call(TeamVideoSeeder::class);
        }

        if ($seedWarehouseGalleries) {
            $this->call(WarehouseGallerySeeder::class);
        }

        if ($seedWarehouseDetails) {
            $this->call(WarehouseDetailSeeder::class);
        }
    }
}
