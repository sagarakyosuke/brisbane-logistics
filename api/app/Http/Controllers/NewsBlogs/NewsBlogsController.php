<?php

namespace App\Http\Controllers\NewsBlogs;

use App\Http\Controllers\Controller;
use App\Http\Resources\NewsBlogs\ArticleResource;
/* ── Models ───────────────────────────────────────────────────────── */
use App\Http\Resources\NewsBlogs\BrowseTopicResource;
use App\Http\Resources\NewsBlogs\CompanyUpdatesResource;
use App\Http\Resources\NewsBlogs\GuideTipsResource;
use App\Http\Resources\NewsBlogs\PracticalGuidesResource;
use App\Models\NewsBlogs\Article;
/* ── Resources ────────────────────────────────────────────────────── */
use App\Models\NewsBlogs\BrowseTopic;
use App\Models\NewsBlogs\CompanyUpdates;
use App\Models\NewsBlogs\GuideTips;
use App\Models\NewsBlogs\PracticalGuides;
use Illuminate\Http\JsonResponse;

class NewsBlogsController extends Controller
{
    public function articles(): JsonResponse
    {
        return response()->json([
            'articles' => ArticleResource::collection(Article::all()),
        ]);
    }

    public function companyUpdates(): JsonResponse
    {
        return response()->json([
            'updates' => CompanyUpdatesResource::collection(CompanyUpdates::all()),
        ]);
    }

    public function featuredGuide(): JsonResponse
    {
        $guide = GuideTips::where('key', 'featured')->first();

        return response()->json([
            'guide' => $guide ? new GuideTipsResource($guide) : null,
        ]);
    }

    public function browseByTopic(): JsonResponse
    {
        return response()->json([
            'title' => 'Browse by topic',
            'topics' => BrowseTopicResource::collection(BrowseTopic::all()),
        ]);
    }

    public function practicalGuides(): JsonResponse
    {
        return response()->json([
            'title' => 'Practical guides',
            'items' => PracticalGuidesResource::collection(
                PracticalGuides::orderBy('sort_order')->get()
            ),
        ]);
    }
}
