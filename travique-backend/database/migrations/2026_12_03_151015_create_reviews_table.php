<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('reviews', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
            $table->foreignId('tour_package_id')->constrained('tour_packages')->onDelete('cascade');
            $table->unique(['user_id', 'tour_package_id']); // Pastikan satu user hanya bisa memberi ulasan satu kali untuk setiap paket wisata
            $table->unsignedTinyInteger('rating'); // Rating dari 1 hingga 5
            $table->text('comment')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('reviews');
    }
};
