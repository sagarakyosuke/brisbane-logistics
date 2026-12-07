<?php

namespace App\Models\AboutUs;

use Illuminate\Database\Eloquent\Model;

class OurBeginningIntro extends Model
{
    protected $fillable = [
        'key',
        'eyebrow',
        'title',
        'description1',
        'description2',
        'badge',
    ];
}
