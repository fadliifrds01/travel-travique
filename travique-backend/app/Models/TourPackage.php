<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class TourPackage extends Model
{
    use HasFactory;

    /**
     * Atribut yang dapat diisi secara massal (mass assignable).
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'name',
        'description',
        'destination_id',
        'slug',
        'price',
        'duration_days',
        'quota',
        'image',
        'is_active',
    ];

    /**
     * Atribut tambahan yang akan disertakan saat model dikonversi ke JSON/Array.
     *
     * @var array<int, string>
     */
    protected $appends = [
        'average_rating',
    ];

    protected $withCount = [
        'reviews',
    ];

    /**
     * Casting tipe data atribut model saat diambil dari database.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'price' => 'decimal:2',
        'duration_days' => 'integer',
        'quota' => 'integer',
        'is_active' => 'boolean',
    ];

    /**
     * Relasi One-to-Many: Satu paket wisata memiliki banyak ulasan (reviews).
     *
     * @return HasMany
     */
    public function reviews(): HasMany
    {
        return $this->hasMany(Review::class);
    }

    /**
     * Relasi BelongsTo: Satu paket wisata terikat pada satu destinasi utama.
     *
     * @return BelongsTo
     */
    public function destination(): BelongsTo
    {
        return $this->belongsTo(Destination::class);
    }

    /**
     * Accessor untuk menghitung dan membulatkan rata-rata rating paket wisata.
     *
     * @return float
     */
    public function getAverageRatingAttribute(): float
    {
        $avg = $this->reviews_avg_rating ?? $this->reviews()->avg('rating');
        return $avg ? round((float) $avg, 1) : 0.0;
    }
}
