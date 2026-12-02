<?php

namespace App\Http\Resources\CaseStudies;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class TheResultResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $result = $this->result;

        $responseSteps = collect($result->response_steps ?? [])
            ->values()
            ->map(fn ($step, $index) => [
                'step' => (string) ($step['step'] ?? $index + 1),
                'title' => $step['title'] ?? '',
                'desc' => $step['desc'] ?? '',
            ]);

        return [
            'id' => (string) $this->id,
            'key' => $this->key,

            'challenge' => [
                'title' => $result->challenge_title,
                'desc' => $result->challenge_description,
            ],

            'response' => [
                'title' => $result->response_title,
                'steps' => $responseSteps,
            ],

            'result' => [
                'eyebrow' => $result->result_eyebrow,
                'iconKey' => $result->result_icon_key,
                'title' => $result->result_title,
                'subtitle' => $result->result_subtitle,
                'points' => $result->result_points ?? [],
            ],

            'images' => [
                'main' => $this->main_image
                    ? asset('storage/' . $this->main_image)
                    : null,

                'topRight' => $this->top_right_image
                    ? asset('storage/' . $this->top_right_image)
                    : null,

                'bottomRight' => $this->bottom_right_image
                    ? asset('storage/' . $this->bottom_right_image)
                    : null,
            ],
        ];
    }
}
