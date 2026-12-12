<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Review;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * Controller REST API untuk mengelola ulasan/rating (Review).
 *
 * Fitur utama:
 * - Endpoint publik untuk melihat daftar ulasan (dengan filter opsional berdasarkan paket wisata).
 * - Endpoint khusus user terautentikasi untuk menulis, mengubah, dan menghapus ulasan mereka sendiri.
 */
class ReviewController extends Controller
{
    /**
     * Menampilkan daftar ulasan.
     *
     * Endpoint : GET /api/reviews
     * Akses    : Publik
     * Query    :
     * - ?tour_package_id={id} : Memfilter ulasan berdasarkan paket wisata tertentu.
     *
     * @param  Request  $request
     * @return JsonResponse
     */
    public function index(Request $request): JsonResponse
    {
        // Eager load relasi 'user' (nama/profil pemberi ulasan) dan 'tourPackage'
        $query = Review::with([
            'user:id,name',
            'tourPackage:id,name,slug'
        ])->latest();

        // Filter berdasarkan tour_package_id jika ada
        if ($request->filled('tour_package_id')) {
            $query->where('tour_package_id', $request->integer('tour_package_id'));
        }

        $reviews = $query->get();

        return response()->json([
            'success' => true,
            'message' => 'Daftar ulasan berhasil diambil',
            'data'    => $reviews,
        ]);
    }

    /**
     * Menyimpan ulasan baru dari user yang sedang login.
     *
     * Endpoint : POST /api/reviews
     * Akses    : Terautentikasi (auth:sanctum)
     *
     * @param  Request  $request
     * @return JsonResponse
     */
    public function store(Request $request): JsonResponse
    {
        $validatorReview = $request->validate([
            'tour_package_id' => ['required', 'integer', 'exists:tour_packages,id'],
            'rating'          => ['required', 'integer', 'min:1', 'max:5'],
            'comment'         => ['nullable', 'string', 'max:1000'],
        ]);

        // Mengambil ID user yang sedang login
        $validatorReview['user_id'] = $request->user()->id;

        // Mengecek apakah user sudah pernah mengulas paket wisata ini
        $existingReview = Review::where('user_id', $validatorReview['user_id'])
            ->where('tour_package_id', $validatorReview['tour_package_id'])
            ->exists();

        // Menghentikan proses jika ulasan sudah pernah dibuat
        if ($existingReview) {
            return response()->json([
                'success' => false,
                'message' => 'Anda sudah memberikan ulasan untuk paket wisata ini',
            ], 400);
        }

        // Menyimpan ulasan baru
        $review = Review::create($validatorReview);

        $review->load(['user:id,name', 'tourPackage:id,name,slug']);

        return response()->json([
            'success' => true,
            'message' => 'Ulasan berhasil ditambahkan',
            'data'    => $review,
        ], 201);
    }

    /**
     * Menampilkan detail satu ulasan berdasarkan ID.
     *
     * Endpoint : GET /api/reviews/{id}
     * Akses    : Publik
     *
     * @param  int  $id
     * @return JsonResponse
     */
    public function show(int $id): JsonResponse
    {
        $review = Review::with(['user:id,name', 'tourPackage:id,name,slug'])->find($id);

        if (! $review) {
            return response()->json([
                'success' => false,
                'message' => 'Ulasan tidak ditemukan',
            ], 404);
        }

        return response()->json([
            'success' => true,
            'message' => 'Detail ulasan berhasil diambil',
            'data'    => $review,
        ]);
    }

    /**
     * Memperbarui ulasan yang sudah ada.
     *
     * Endpoint : PUT / PATCH /api/reviews/{id}
     * Akses    : Terautentikasi (Hanya pemilik ulasan atau admin)
     *
     * @param  Request  $request
     * @param  int      $id
     * @return JsonResponse
     */
    public function update(Request $request, int $id): JsonResponse
    {
        $review = Review::find($id);

        if (! $review) {
            return response()->json([
                'success' => false,
                'message' => 'Ulasan tidak ditemukan',
            ], 404);
        }

        // Validasi kepemilikan: pastikan yang mengedit adalah pembuat ulasan (kecuali jika ditambah role admin)
        if ($review->user_id !== $request->user()->id) {
            return response()->json([
                'success' => false,
                'message' => 'Anda tidak berhak mengubah ulasan ini',
            ], 403);
        }

        // Validasi untuk update review
        $validated = $request->validate([
            'rating'  => ['sometimes', 'required', 'integer', 'min:1', 'max:5'],
            'comment' => ['nullable', 'string', 'max:1000'],
        ]);

        $review->update($validated);
        $review->load(['user:id,name', 'tourPackage:id,name,slug']);

        return response()->json([
            'success' => true,
            'message' => 'Ulasan berhasil diperbarui',
            'data'    => $review,
        ]);
    }

    /**
     * Menghapus ulasan dari database.
     *
     * Endpoint : DELETE /api/reviews/{id}
     * Akses    : Terautentikasi (Pemilik ulasan atau admin)
     *
     * @param  Request  $request
     * @param  int      $id
     * @return JsonResponse
     */
    public function destroy(Request $request, int $id): JsonResponse
    {
        $review = Review::find($id);

        if (! $review) {
            return response()->json([
                'success' => false,
                'message' => 'Ulasan tidak ditemukan',
            ], 404);
        }

        // Validasi kepemilikan ulasan
        if (
            $review->user_id !== $request->user()->id &&
            $request->user()->role !== 'admin'
        ) {
            return response()->json([
                'success' => false,
                'message' => 'Anda tidak berhak menghapus ulasan ini',
            ], 403);
        }

        $review->delete();

        return response()->json([
            'success' => true,
            'message' => 'Ulasan berhasil dihapus',
        ]);
    }
}
