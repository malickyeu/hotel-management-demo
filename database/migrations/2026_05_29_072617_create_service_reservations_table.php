<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Rezervace služeb.
        Schema::create('service_reservations', function (Blueprint $table) {
            $table->id();
            $table->foreignId('guest_id')->constrained('guests')->cascadeOnDelete();
            $table->foreignId('service_id')->constrained('services')->cascadeOnDelete();
            $table->dateTime('reserved_for');
            $table->unsignedSmallInteger('party_size')->default(1);
            $table->string('status')->default('pending'); // pending, confirmed, cancelled, completed
            $table->decimal('price', 10, 2)->default(0);  // cena v okamžiku rezervace
            $table->text('note')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('service_reservations');
    }
};
