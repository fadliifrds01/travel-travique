<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Destination;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Storage;

class DestinationController extends Controller
{
    /**
     * Menampilkan daftar seluruh destinasi wisata beserta paket turnya.
     *
     * @return JsonResponse
     */
    public function index(): JsonResponse
    {
        $destinations = Destination::with('tourPackages')->latest()->get();

        return response()->json([
            'success' => true,
            'message' => 'Daftar destinasi berhasil diambil',
            'data'    => $destinations
        ]);
    }

    /**
     * Menyimpan data destinasi wisata baru.
     *
     * @param Request $request
     * @return JsonResponse
     */
    public function store(Request $request): JsonResponse
    {
        // Validasi input data destinasi baru
        $validated = $request->validate([
            'name'        => ['required', 'string', 'max:255'],
            'description' => ['required', 'string'],
            'location'    => ['required', 'string', 'max:255'],
            'image'       => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
        ]);

        // Tangani proses upload gambar jika ada
        if ($request->hasFile('image')) {
            $validated['image'] = $request->file('image')->store('destinations', 'public');
        }

        // Generate slug unik otomatis dari kolom name
        $validated['slug'] = $this->generateUniqueSlug($validated['name']);

        $destination = Destination::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Destinasi berhasil ditambahkan',
            'data'    => $destination
        ], 201);
    }

    /**
     * Menampilkan detail destinasi wisata berdasarkan slug.
     *
     * @param string $slug
     * @return JsonResponse
     */
    public function show(string $slug): JsonResponse
    {
        $destination = Destination::with('tourPackages')->where('slug', $slug)->firstOrFail();

        return response()->json([
            'success'   => true,
            'message'   => 'Detail destinasi berhasil diambil',
            'data'      => $destination
        ]);
    }

    /**
     * Memperbarui data destinasi wisata.
     *
     * @param Request $request
     * @param string $id
     * @return JsonResponse
     */
    public function update(Request $request, string $id): JsonResponse
    {
        $destination = Destination::findOrFail($id);

        // Validasi input pembaruan data
        $validated = $request->validate([
            'name'        => ['sometimes', 'required', 'string', 'max:255'],
            'description' => ['sometimes', 'required', 'string'],
            'location'    => ['sometimes', 'required', 'string', 'max:255'],
            'image'       => ['sometimes', 'nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
        ]);

        // Tangani jika ada file gambar baru yang di-upload
        if ($request->hasFile('image')) {
            // Hapus gambar lama dari storage jika ada
            if ($destination->image && Storage::disk('public')->exists($destination->image)) {
                Storage::disk('public')->delete($destination->image);
            }
            $validated['image'] = $request->file('image')->store('destinations', 'public');
        }

        // Generate ulang slug hanya jika kolom 'name' ikut diubah
        if (isset($validated['name'])) {
            $validated['slug'] = $this->generateUniqueSlug(
                $validated['name'],
                $destination->id
            );
        }

        // Simpan perubahan data
        $destination->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Destinasi berhasil diperbarui',
            'data'    => $destination->fresh()
        ]);
    }

    /**
     * Menghapus data destinasi wisata.
     *
     * @param string $id
     * @return JsonResponse
     */
    public function destroy(string $id): JsonResponse
    {
        $destination = Destination::findOrFail($id);

        // Hapus file gambar fisik dari storage jika ada
        if ($destination->image && Storage::disk('public')->exists($destination->image)) {
            Storage::disk('public')->delete($destination->image);
        }

        $destination->delete();

        return response()->json([
            'success' => true,
            'message' => 'Destinasi berhasil dihapus dari daftar'
        ]);
    }

    /**
     * Helper untuk membuat slug yang unik di database.
     *
     * @param string $name
     * @param int|null $ignoreId
     * @return string
     */
    private function generateUniqueSlug(string $name, ?int $ignoreId = null): string
    {
        $baseSlug = Str::slug($name);
        $slug = $baseSlug;
        $counter = 1;

        // Cek apakah slug sudah ada, abaikan ID saat proses update
        while (
            Destination::where('slug', $slug)
                ->when($ignoreId, fn ($query) => $query->where('id', '!=', $ignoreId))
                ->exists()
        ) {
            $slug = $baseSlug . '-' . $counter;
            $counter++;
        }

        return $slug;
    }
}
