<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Review extends Model
{
    //
    use HasFactory;

    protected $fillable = [
        'user_id',
        'tour_package_id',
        'rating',
        'comment',
    ];

    // Ulasan ini milik satu user tertentu
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    // Ulasan ini milik satu paket wisata tertentu
    public function tourPackage(): BelongsTo
    {
        return $this->belongsTo(TourPackage::class, 'tour_package_id');
    }
}
