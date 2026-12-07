<?php

namespace App\Models\AboutUs;

use Illuminate\Database\Eloquent\Model;

class KeyMomentIntro extends Model
{
    protected $fillable = [
        'key',
        'eyebrow',
        'title',
        'subtitle',
    ];
}
