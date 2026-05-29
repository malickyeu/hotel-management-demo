<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('rooms', function (Blueprint $table) {
            $table->id();
            $table->string('number')->unique();
            $table->string('name');
            $table->text('description')->nullable();
            $table->unsignedSmallInteger('floor')->default(0);
            $table->unsignedSmallInteger('capacity')->default(2);
            $table->string('type')->default('standard'); // standard, deluxe, suite, apartmán
            $table->decimal('price_per_night', 10, 2)->default(0);
            $table->string('background_image_path')->nullable(); // FHD pozadí na TV
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('rooms');
    }
};
