<?php

namespace App\Models\Faqs;

use Illuminate\Database\Eloquent\Model;

class UsefulGuide extends Model
{
    protected $fillable = [
        'key',
        'eyebrow',
        'section_title',
        'title',
        'desc',
        'icon_key',
        'path',
    ];
}
