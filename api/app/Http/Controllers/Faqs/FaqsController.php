<?php

namespace App\Http\Controllers\Faqs;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;

/* ── Models ───────────────────────────────────────────────────────── */
use App\Models\Faqs\Faq;
use App\Models\Faqs\UsefulGuide;

/* ── Resources ────────────────────────────────────────────────────── */
use App\Http\Resources\Faqs\UsefulGuideResource;

class FaqsController extends Controller
{
    
    public function whatDoYouNeed(): JsonResponse
    {
        $faqs = Faq::all();

        $firstFaq = $faqs->first();

        $topics = $faqs->groupBy('category_id')->map(function ($group) {
            $first = $group->first();

            return [
                'id' => $first->category_id,
                'title' => $first->category_title,
                'desc' => $first->category_desc,
                'iconKey' => $first->icon_key,
                'questions' => $group->map(function ($item) {
                    return [
                        'question' => $item->question,
                        'answer' => $item->answer,
                    ];
                })->values(),
            ];
        })->values();

        return response()->json([
            'title' => $firstFaq?->section_title,
            'subtitle' => $firstFaq?->section_subtitle,
            'topics' => $topics,
        ]);
    }


    public function usefulGuide(): JsonResponse
    {
        $guides = UsefulGuide::orderBy('id')->get();

        $firstGuide = $guides->first();

        return response()->json([
            'eyebrow' => $firstGuide?->section_eyebrow,
            'title' => $firstGuide?->section_title,
            'guides' => UsefulGuideResource::collection($guides),
        ]);
    }
}