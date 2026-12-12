<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\TourPackage;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

/**
 * Controller REST API untuk mengelola resource Paket Wisata (TourPackage).
 *
 * Fitur utama:
 * - Endpoint publik untuk melihat daftar paket (dengan filter) dan detail paket via slug.
 * - Endpoint khusus admin (auth:sanctum + role:admin) untuk membuat, memperbarui, dan menghapus paket.
 * - Pembuatan slug unik otomatis beserta penanganan anti-bentrok saat create dan update.
 * - Pengelolaan upload serta penghapusan file gambar pada disk publik (`storage/app/public`).
 */
class TourPackageController extends Controller
{
    /**
     * Mengambil daftar paket wisata beserta data destinasi induknya.
     *
     * Endpoint : GET /api/tour-packages
     * Akses    : Publik
     * Query    :
     * - ?destination_id={id} : Memfilter paket berdasarkan ID destinasi.
     * - ?only_active=true    : Hanya menampilkan paket yang aktif (`is_active = true`).
     *
     * @param  Request  $request
     * @return JsonResponse
     */
    public function index(Request $request): JsonResponse
    {
        // Eager load relasi 'destination' agar tidak terjadi N+1 query saat mengambil nama/lokasi destinasi
        $query = TourPackage::with('destination')
        ->withAvg('reviews', 'rating') // Menghasilkan kolom: reviews_avg_rating, untuk menampilkan rata-rata rating dari ulasan terkait
        ->withCount('reviews')         // Menghasilkan kolom: reviews_count, untuk menampilkan jumlah ulasan terkait
        ->latest();

        // Terapkan filter berdasarkan destination_id jika parameter dikirim
        if ($request->filled('destination_id')) {
            $query->where('destination_id', $request->integer('destination_id'));
        }

        // Terapkan filter paket aktif jika query param only_active disertakan
        if ($request->has('only_active')) {
            $query->where('is_active', $request->boolean('only_active'));
        }

        $packages = $query->get();

        return response()->json([
            'success' => true,
            'message' => 'Daftar paket tour berhasil diambil',
            'data'    => $packages,
        ]);
    }

    /**
     * Menyimpan paket wisata baru ke dalam database.
     *
     * Endpoint : POST /api/tour-packages
     * Akses    : Khusus Admin (auth:sanctum + role:admin)
     *
     * @param  Request  $request
     * @return JsonResponse
     */
    public function store(Request $request): JsonResponse
    {
        // Validasi payload masuk; destination_id wajib ada di tabel destinations
        $validatorTourPackage = $request->validate([
            'destination_id' => ['required', 'integer', 'exists:destinations,id'],
            'name'           => ['required', 'string', 'max:150'],
            'description'    => ['required', 'string'],
            'price'          => ['required', 'numeric', 'min:0'],
            'duration_days'  => ['required', 'integer', 'min:1'],
            'quota'          => ['required', 'integer', 'min:1'],
            'image'          => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
            'is_active'      => ['nullable', 'boolean'],
        ]);

        // Generate slug unik dari nama paket dan tetapkan status aktif default jika tidak dikirim
        $validatorTourPackage['slug'] = $this->generateUniqueSlug($validatorTourPackage['name']);
        $validatorTourPackage['is_active'] = $request->has('is_active')
            ? $request->boolean('is_active')
            : true;

        // Simpan file gambar ke storage/app/public/tour-packages jika ada file yang diupload
        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('tour-packages', 'public');
            $validatorTourPackage['image'] = Storage::url($path);
        }

        $package = TourPackage::create($validatorTourPackage);

        // Sertakan relasi destination pada respons agar client langsung mendapat informasi lengkap
        $package->load('destination');

        return response()->json([
            'success' => true,
            'message' => 'Paket tour berhasil ditambahkan',
            'data'    => $package,
        ], 201);
    }

    /**
     * Menampilkan detail satu paket wisata berdasarkan slug.
     *
     * Endpoint : GET /api/tour-packages/{slug}
     * Akses    : Publik
     *
     * @param  string  $slug
     * @return JsonResponse
     */
    public function show(string $slug): JsonResponse
    {
        $package = TourPackage::with('destination')
            ->where('slug', $slug)
            ->first();

        // Kembalikan 404 jika paket dengan slug tersebut tidak ditemukan
        if (! $package) {
            return response()->json([
                'success' => false,
                'message' => 'Paket tour tidak ditemukan',
            ], 404);
        }

        return response()->json([
            'success' => true,
            'message' => 'Detail paket tour berhasil diambil',
            'data'    => $package,
        ]);
    }

    /**
     * Memperbarui data paket wisata yang sudah ada berdasarkan ID.
     *
     * Endpoint : PUT / PATCH /api/tour-packages/{id}
     * Akses    : Khusus Admin (auth:sanctum + role:admin)
     *
     * @param  Request  $request
     * @param  int      $id
     * @return JsonResponse
     */
    public function update(Request $request, int $id): JsonResponse
    {
        $package = TourPackage::find($id);

        // Kembalikan 404 jika data paket yang ingin diubah tidak ada
        if (! $package) {
            return response()->json([
                'success' => false,
                'message' => 'Paket tour tidak ditemukan',
            ], 404);
        }

        // 'sometimes' memungkinkan pembaruan parsial (misalnya hanya ubah harga atau status aktif)
        $validatorTourPackage = $request->validate([
            'destination_id' => ['sometimes', 'required', 'integer', 'exists:destinations,id'],
            'name'           => ['sometimes', 'required', 'string', 'max:150'],
            'description'    => ['sometimes', 'required', 'string'],
            'price'          => ['sometimes', 'required', 'numeric', 'min:0'],
            'duration_days'  => ['sometimes', 'required', 'integer', 'min:1'],
            'quota'          => ['sometimes', 'required', 'integer', 'min:1'],
            'image'          => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
            'is_active'      => ['sometimes', 'boolean'],
        ]);

        // Perbarui slug hanya jika 'name' ikut dikirim dan nilainya berbeda dari nama saat ini
        if (array_key_exists('name', $validatorTourPackage) && $validatorTourPackage['name'] !== $package->name) {
            $validatorTourPackage['slug'] = $this->generateUniqueSlug($validatorTourPackage['name'], $package->id);
        }

        // Normalisasi nilai boolean jika is_active dikirim lewat form-data atau JSON
        if ($request->has('is_active')) {
            $validatorTourPackage['is_active'] = $request->boolean('is_active');
        }

        // Jika ada gambar baru: hapus file lama lalu simpan file baru; jika tidak ada: pertahankan gambar lama
        if ($request->hasFile('image')) {
            $this->deleteStoredImage($package->image);
            $path = $request->file('image')->store('tour-packages', 'public');
            $validatorTourPackage['image'] = Storage::url($path);
        } else {
            unset($validatorTourPackage['image']);
        }

        $package->update($validatorTourPackage);
        $package->load('destination');

        return response()->json([
            'success' => true,
            'message' => 'Paket tour berhasil diperbarui',
            'data'    => $package,
        ]);
    }

    /**
     * Menghapus paket wisata dari database beserta file gambarnya (jika ada).
     *
     * Endpoint : DELETE /api/tour-packages/{id}
     * Akses    : Khusus Admin (auth:sanctum + role:admin)
     *
     * @param  int  $id
     * @return JsonResponse
     */
    public function destroy(int $id): JsonResponse
    {
        $package = TourPackage::find($id);

        // Kembalikan 404 jika ID paket tidak ditemukan
        if (! $package) {
            return response()->json([
                'success' => false,
                'message' => 'Paket tour tidak ditemukan',
            ], 404);
        }

        // Bersihkan file gambar di storage publik sebelum menghapus record database
        $this->deleteStoredImage($package->image);
        $package->delete();

        return response()->json([
            'success' => true,
            'message' => 'Paket tour berhasil dihapus',
        ]);
    }

    /**
     * Membuat slug URL-friendly yang unik berdasarkan nama paket wisata.
     *
     * Jika slug dasar sudah digunakan oleh paket lain, loop akan menambahkan
     * akhiran angka (-1, -2, dst.) hingga menemukan slug yang tersedia.
     *
     * @param  string    $name
     * @param  int|null  $ignoreId  ID paket yang dikecualikan saat proses update
     * @return string
     */
    private function generateUniqueSlug(string $name, ?int $ignoreId = null): string
    {
        $baseSlug = Str::slug($name);
        $slug = $baseSlug;
        $counter = 1;

        while (
            TourPackage::where('slug', $slug)
                ->when($ignoreId, fn ($query) => $query->where('id', '!=', $ignoreId))
                ->exists()
        ) {
            $slug = $baseSlug . '-' . $counter;
            $counter++;
        }

        return $slug;
    }

    /**
     * Menghapus file gambar dari disk 'public' apabila path berawalan '/storage/'.
     *
     * @param  string|null  $imageUrl
     * @return void
     */
    private function deleteStoredImage(?string $imageUrl): void
    {
        if (! $imageUrl) {
            return;
        }

        $prefix = '/storage/';

        if (str_starts_with($imageUrl, $prefix)) {
            $relativePath = substr($imageUrl, strlen($prefix));

            if (Storage::disk('public')->exists($relativePath)) {
                Storage::disk('public')->delete($relativePath);
            }
        }
    }
}
