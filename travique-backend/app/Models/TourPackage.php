<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class TourPackage extends Model
{
    use HasFactory;

    // 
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

    // casts untuk mengubah tipe data atribut model saat diambil dari database.
    protected $casts = [
        'price' => 'decimal:2',
        'duration_days' => 'integer',
        'quota' => 'integer',
        'is_active' => 'boolean',
    ];

    public function destination(): BelongsTo
    {
        return $this->belongsTo(Destination::class);
    }
    /**
    * Belongsto adalah relasi yang menunjukkan bahwa model ini (TourPackage) memiliki
    * hubungan dengan model lain (Destination) melalui foreign key.
    * Dalam hal ini, setiap TourPackage terkait dengan satu Destination.
    */
}
