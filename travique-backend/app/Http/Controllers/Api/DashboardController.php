<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Destination;
use App\Models\Review;
use App\Models\TourPackage;
use Illuminate\Http\JsonResponse;

class DashboardController extends Controller
{
    /**
     * Mengambil statistik utama untuk Dashboard Admin.
     */
    public function index(): JsonResponse
    {
        // Menghitung total data destinasi
        $totalDestinations = Destination::count();

        // Menghitung total paket wisata
        $totalTourPackages = TourPackage::count();

        // Menghitung total ulasan
        $totalReviews = Review::count();

        // Menghitung rata-rata rating dari seluruh ulasan
        $averageRating = Review::avg('rating');

        return response()->json([
            'success' => true,
            'message' => 'Statistik dashboard berhasil diambil',
            'data' => [
                'total_destinations' => $totalDestinations,
                'total_tour_packages' => $totalTourPackages,
                'total_reviews' => $totalReviews,
                'average_rating' => round($averageRating ?? 0, 1),
            ],
        ]);
    }
}
