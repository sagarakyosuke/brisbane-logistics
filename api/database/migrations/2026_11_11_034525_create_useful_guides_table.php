
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('useful_guides', function (Blueprint $table) {
            $table->id();
            $table->string('key')->unique();

            // Section content
            $table->string('eyebrow')->nullable();
            $table->string('section_title')->nullable();

            // Guide content
            $table->string('title');
            $table->string('desc');
            $table->string('icon_key');
            $table->string('path');

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('useful_guides');
    }
};
