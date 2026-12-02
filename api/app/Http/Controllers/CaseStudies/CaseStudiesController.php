<?php

namespace App\Http\Controllers\CaseStudies;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;

/* ── Resources ────────────────────────────────────────────────────── */
use App\Http\Resources\CaseStudies\CaseStudyResource;
use App\Http\Resources\CaseStudies\PreviousCaseStudyResource;
use App\Http\Resources\CaseStudies\TheResultResource;
use App\Http\Resources\CaseStudies\ClientFeedbackResource;
use App\Http\Resources\CaseStudies\MoreClientFeedbackResource;
use App\Http\Resources\CaseStudies\WhyClientsStayResource;

/* ── Models ───────────────────────────────────────────────────────── */
use App\Models\CaseStudies\CaseStudy;
use App\Models\CaseStudies\ClientFeedback;
use App\Models\CaseStudies\MoreClientFeedback;
use App\Models\CaseStudies\WhyClientValue;

class CaseStudiesController extends Controller
{
    // public function latestCaseStudies(): JsonResponse
    // {
    //     $latest = CaseStudy::with('points')->where('status', 'published')->first();

    //     return response()->json([
    //         'latest' => $latest ? new CaseStudyResource($latest) : null,
    //     ]);
    // }

    public function latestCaseStudies(): JsonResponse
    {
        $latest = CaseStudy::with('points')
            ->where('status', 'published')
            ->latest()
            ->get();

        return response()->json([
            'latest' => CaseStudyResource::collection($latest),
        ]);
    }

    public function previousCaseStudies(): JsonResponse
    {
        $previous = CaseStudy::where('status', 'Placeholder')->get();

        return response()->json([
            'previous' => PreviousCaseStudyResource::collection($previous),
        ]);
    }

    // public function theResult(): JsonResponse
    // {
    //     $study = CaseStudy::with(['points', 'result'])
    //         ->where('key', 'urgent-delivery')
    //         ->where('status', 'published')
    //         ->firstOrFail();

    //     abort_if(!$study->result, 404, 'Case study result not found.');

    //     return response()->json(new TheResultResource($study));
    // }
    
    public function theResult(): JsonResponse
    {
        $results = CaseStudy::with('result')
            ->where('status', 'published')
            ->whereHas('result')
            ->latest()
            ->get();

        return response()->json([
            'results' => TheResultResource::collection($results),
        ]);
    }

    public function clientFeedbacks(): JsonResponse
    {
        return response()->json([
            'feedbacks' => ClientFeedbackResource::collection(ClientFeedback::all()),
        ]);
    }

    public function moreClientFeedbacks(): JsonResponse
    {
        return response()->json([
            'feedbacks' => MoreClientFeedbackResource::collection(MoreClientFeedback::all()),
        ]);
    }

    public function whyClientsStayWithUs(): JsonResponse
    {
        $values = WhyClientValue::all();
        
        return response()->json(WhyClientsStayResource::collection($values));
    }
}