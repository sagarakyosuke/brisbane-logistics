
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('our_beginning_intros', function (Blueprint $table) {
            $table->id();
            $table->string('key')->unique();
            $table->string('eyebrow');
            $table->string('title');
            $table->text('description1');
            $table->text('description2');
            $table->string('badge');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('our_beginning_intros');
    }
};
