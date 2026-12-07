<?php

namespace App\Http\Controllers\AboutUs;

use App\Http\Controllers\Controller;
use App\Http\Resources\AboutUs\KeyMomentIntroResource;
use Illuminate\Http\JsonResponse;

/* ── Models ───────────────────────────────────────────────────────── */
use App\Models\AboutUs\Overview;
use App\Models\AboutUs\WhatWeHandle;
use App\Models\AboutUs\WhyChoose;
use App\Models\AboutUs\OurBeginning;
use App\Models\AboutUs\KeyMoment;
use App\Models\AboutUs\OurPerspective;

/* ── Resources ────────────────────────────────────────────────────── */
use App\Http\Resources\AboutUs\OverviewResource;
use App\Http\Resources\AboutUs\WhatWeHandleResource;
use App\Http\Resources\AboutUs\WhyChooseResource;
use App\Http\Resources\AboutUs\OurBeginningResource;
use App\Http\Resources\AboutUs\KeyMomentResource;
use App\Http\Resources\AboutUs\OurBeginningIntroResource;
use App\Http\Resources\AboutUs\OurPerspectiveResource;
use App\Http\Resources\AboutUs\TeamIntroResource;
use App\Http\Resources\AboutUs\TeamMemberResource;
use App\Http\Resources\AboutUs\TeamVideoResource;
use App\Http\Resources\AboutUs\WarehouseDetailResource;
use App\Http\Resources\AboutUs\WarehouseGalleryResource;
use App\Http\Resources\AboutUs\WhatWeHandleIntroResource;
use App\Http\Resources\AboutUs\WhyChooseIntroResource;
use App\Models\AboutUs\KeyMomentIntro;
use App\Models\AboutUs\OurBeginningIntro;
use App\Models\AboutUs\SeeTheTeamIntro;
use App\Models\AboutUs\TeamIntro;
use App\Models\AboutUs\TeamMember;
use App\Models\AboutUs\TeamVideo;
use App\Models\AboutUs\WarehouseDetail;
use App\Models\AboutUs\WarehouseGallery;
use App\Models\AboutUs\WhatWeHandleIntro;
use App\Models\AboutUs\WhyChooseIntro;

class AboutUsController extends Controller
{
    public function overview(): JsonResponse
    {
        $overview = Overview::orderBy('id')->get();

        return response()->json([
            'overview' => OverviewResource::collection($overview),
        ]);
    }

    public function whatWeHandle(): JsonResponse
    {
        $intro = WhatWeHandleIntro::where('key', 'main')->first();

        return response()->json([
            'intro' => $intro ? new WhatWeHandleIntroResource($intro) : null,
            'items' => WhatWeHandleResource::collection(
                WhatWeHandle::orderBy('sort_order')->get()
            ),
        ]);
    }
    
    public function whyChoose(): JsonResponse
    {
        $intro = WhyChooseIntro::where('key', 'main')->first();

        return response()->json([
            'intro' => $intro ? new WhyChooseIntroResource($intro) : null,
            'values' => WhyChooseResource::collection(
                WhyChoose::orderBy('sort_order')->get()
            ),
        ]);
    }

    public function ourBeginnings(): JsonResponse
    {
        $intro = OurBeginningIntro::where('key', 'main')->first();

        return response()->json([
            'intro' => $intro ? new OurBeginningIntroResource($intro) : null,
            'values' => OurBeginningResource::collection(
                OurBeginning::orderBy('sort_order')->get()
            ),
        ]);
    }
    
    public function keyMoments(): JsonResponse
    {
        $intro = KeyMomentIntro::where('key', 'main')->first();

        return response()->json([
            'intro' => $intro ? new KeyMomentIntroResource($intro) : null,
            'moments' => KeyMomentResource::collection(
                KeyMoment::orderBy('sort_order')->get()
            ),
        ]);
    }

    public function ourPerspective(): JsonResponse
    {
        $perspective = OurPerspective::where('key', 'main')->first();

        return response()->json([
            'perspective' => $perspective ? new OurPerspectiveResource($perspective) : null,
        ]);
    }

    public function meetOurTeam(): JsonResponse
    {
        $intro = TeamIntro::where('key', 'main')->first();

        return response()->json([
            'intro' => $intro ? new TeamIntroResource($intro) : null,
            'members' => TeamMemberResource::collection(
                TeamMember::orderBy('sort_order')->get()
            ),
        ]);
    }

    public function seeTheTeam(): JsonResponse
    {
        $intro = SeeTheTeamIntro::where('key', 'main')->first();

        return response()->json([
            'eyebrow' => $intro?->eyebrow,
            'title' => $intro?->title,
            'videos' => TeamVideoResource::collection(
                TeamVideo::orderBy('sort_order')->get()
            ),
        ]);
    }

    public function warehouseGalleries(): JsonResponse
    {
        return response()->json([
            'images' => WarehouseGalleryResource::collection(
                WarehouseGallery::orderBy('sort_order')->get()
            ),
        ]);
    }

    public function warehouseDetails(): JsonResponse
    {
        return response()->json([
            'details' => WarehouseDetailResource::collection(
                WarehouseDetail::orderBy('sort_order')->get()
            ),
        ]);
    }
}