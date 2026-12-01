Travel Booking API (travel-backend)

RESTful API backend untuk aplikasi travel booking berbasis Laravel, MySQL, dan Laravel Sanctum dengan role-based access control (role:admin). Dokumentasi ini mencakup arsitektur data, instalasi lokal, seluruh endpoint API (Auth, Profile, Destinations, dan Tour Packages), aturan validasi, kode implementasi modul TourPackage, serta contoh request dan response.

Daftar Isi

Arsitektur & Fitur Utama

Instalasi & Menjalankan Proyek

Relasi Data & Skema Tabel tour_packages

Daftar Endpoint API

Aturan Validasi TourPackage

Kode Implementasi TourPackage & Routes

Contoh Request & Response

Kode HTTP Status & Penanganan Error

1. Arsitektur & Fitur Utama

Autentikasi & Profil (Laravel Sanctum): Registrasi, login, logout (pencabutan token aktif), dan pengambilan data profil pengguna yang login.

Destinations: Manajemen destinasi wisata dengan pembuatan slug unik otomatis, detail destinasi berdasarkan slug, dan proteksi CRUD khusus admin (auth:sanctum + role:admin).

Tour Packages: Manajemen paket wisata yang terhubung ke Destination melalui relasi one-to-many (destination_id), lengkap dengan pembuatan slug unik otomatis, filter ?destination_id= dan ?only_active=true, serta proteksi CRUD khusus admin.

Konsistensi Respons API: Endpoint mengembalikan JSON terstruktur dengan field success, message, dan data (menggunakan JsonResponse pada TourPackageController).

2. Instalasi & Menjalankan Proyek

Install dependensi PHP:

composer install


Salin file konfigurasi dan buat application key:

cp .env.example .env
php artisan key:generate


Atur konfigurasi database di .env:

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=nama_database_kamu
DB_USERNAME=root
DB_PASSWORD=


Jalankan migrasi database:

php artisan migrate


Jalankan server pengembangan lokal:

php artisan serve


Base URL API secara default berada di http://127.0.0.1:8000/api.

3. Relasi Data & Skema Tabel tour_packages

Relasi One-to-Many (Destination <-> TourPackage)

Satu Destination memiliki banyak (hasMany) TourPackage.

Setiap TourPackage dimiliki oleh (belongsTo) satu Destination melalui foreign key destination_id (onDelete('cascade')).

Skema Kolom tour_packages

Kolom

Tipe Data

Keterangan

id

BIGINT UNSIGNED (PK)

Primary key otomatis

destination_id

BIGINT UNSIGNED (FK)

Merujuk ke destinations.id (onDelete('cascade'))

name

VARCHAR(150)

Nama paket wisata

slug

VARCHAR(255) (UNIQUE)

Slug URL unik otomatis (Str::slug + -1, -2, dst. jika sudah dipakai)

description

TEXT

Deskripsi lengkap paket wisata

price

DECIMAL(12,2)

Harga paket wisata

duration_days

SMALLINT UNSIGNED

Durasi paket dalam hari (minimal 1)

quota

INT UNSIGNED

Kuota peserta (minimal 1)

image

VARCHAR(255) (NULLABLE)

Path atau nama file gambar paket (opsional)

is_active

BOOLEAN (DEFAULT true)

Status aktif (true) atau nonaktif (false) paket

created_at / updated_at

TIMESTAMP

Waktu pembuatan dan pembaruan data

4. Daftar Endpoint API

Authentication & Profile

Method

Endpoint

Akses

Fungsi

POST

/api/auth/register

Public

Mendaftarkan akun pengguna baru

POST

/api/auth/login

Public

Login pengguna dan mengambil bearer token Sanctum

POST

/api/auth/logout

auth:sanctum

Logout dan mencabut token aktif

GET

/api/profile

auth:sanctum

Mengambil data profil pengguna yang sedang login

Destinations

Method

Endpoint

Akses

Fungsi

GET

/api/destinations

Public

Mengambil daftar destinasi wisata

GET

/api/destinations/{slug}

Public

Mengambil detail destinasi berdasarkan slug

POST

/api/destinations

auth:sanctum, role:admin

Menambahkan destinasi wisata baru

PUT / PATCH

/api/destinations/{id}

auth:sanctum, role:admin

Memperbarui data destinasi berdasarkan id

DELETE

/api/destinations/{id}

auth:sanctum, role:admin

Menghapus destinasi berdasarkan id

Tour Packages

Method

Endpoint

Akses

Fungsi

GET

/api/tour-packages

Public

Mengambil daftar paket tour + relasi destination (?destination_id=, ?only_active=true)

GET

/api/tour-packages/{slug}

Public

Mengambil detail paket tour berdasarkan slug + relasi destination

POST

/api/tour-packages

auth:sanctum, role:admin

Menambahkan paket tour baru dengan slug unik otomatis

PUT / PATCH

/api/tour-packages/{id}

auth:sanctum, role:admin

Memperbarui paket tour berdasarkan id (slug diperbarui jika name berubah)

DELETE

/api/tour-packages/{id}

auth:sanctum, role:admin

Menghapus paket tour berdasarkan id

5. Aturan Validasi TourPackage

Tambah Data (POST /api/tour-packages)

destination_id: required, integer, exists:destinations,id

name: required, string, max:150

description: required, string

price: required, numeric, min:0

duration_days: required, integer, min:1

quota: required, integer, min:1

image: nullable, string, max:255

is_active: nullable, boolean

Perbarui Data (PUT / PATCH /api/tour-packages/{id})

destination_id: sometimes, required, integer, exists:destinations,id

name: sometimes, required, string, max:150

description: sometimes, required, string

price: sometimes, required, numeric, min:0

duration_days: sometimes, required, integer, min:1

quota: sometimes, required, integer, min:1

image: nullable, string, max:255

is_active: sometimes, boolean

6. Kode Implementasi TourPackage & Routes

Migration (database/migrations/2026_12_01_000001_create_tour_packages_table.php)

<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('tour_packages', function (Blueprint $table) {
            $table->id();
            $table->foreignId('destination_id')->constrained('destinations')->onDelete('cascade');
            $table->string('name', 150);
            $table->string('slug')->unique();
            $table->text('description');
            $table->decimal('price', 12, 2);
            $table->unsignedSmallInteger('duration_days');
            $table->unsignedInteger('quota');
            $table->string('image')->nullable();
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('tour_packages');
    }
};


Model TourPackage (app/Models/TourPackage.php)

<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class TourPackage extends Model
{
    use HasFactory;

    protected $fillable = [
        'destination_id',
        'name',
        'slug',
        'description',
        'price',
        'duration_days',
        'quota',
        'image',
        'is_active',
    ];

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
}


Relasi di Model Destination (app/Models/Destination.php)

<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Destination extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'slug',
        'description',
        'location',
        'image',
    ];

    public function tourPackages(): HasMany
    {
        return $this->hasMany(TourPackage::class);
    }
}


Controller TourPackageController (app/Http/Controllers/Api/TourPackageController.php)

<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\TourPackage;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

/**
 * Controller API untuk mengelola data Paket Wisata (TourPackage).
 */
class TourPackageController extends Controller
{
    /**
     * Menampilkan daftar paket tour beserta relasi destination.
     * Query opsional: ?destination_id=1&only_active=true
     */
    public function index(Request $request): JsonResponse
    {
        $query = TourPackage::with('destination')->latest();

        if ($request->filled('destination_id')) {
            $query->where('destination_id', $request->integer('destination_id'));
        }

        if ($request->boolean('only_active', false)) {
            $query->where('is_active', true);
        }

        $packages = $query->get();

        return response()->json([
            'success' => true,
            'message' => 'Daftar paket tour berhasil diambil',
            'data' => $packages,
        ]);
    }

    /**
     * Menyimpan paket tour baru (khusus admin).
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'destination_id' => ['required', 'integer', 'exists:destinations,id'],
            'name' => ['required', 'string', 'max:150'],
            'description' => ['required', 'string'],
            'price' => ['required', 'numeric', 'min:0'],
            'duration_days' => ['required', 'integer', 'min:1'],
            'quota' => ['required', 'integer', 'min:1'],
            'image' => ['nullable', 'string', 'max:255'],
            'is_active' => ['nullable', 'boolean'],
        ]);

        $validated['slug'] = $this->generateUniqueSlug($validated['name']);
        $validated['is_active'] = $validated['is_active'] ?? true;

        $package = TourPackage::create($validated);
        $package->load('destination');

        return response()->json([
            'success' => true,
            'message' => 'Paket tour berhasil ditambahkan',
            'data' => $package,
        ], 201);
    }

    /**
     * Menampilkan detail paket tour berdasarkan slug.
     */
    public function show(string $slug): JsonResponse
    {
        $package = TourPackage::with('destination')
            ->where('slug', $slug)
            ->first();

        if (!$package) {
            return response()->json([
                'success' => false,
                'message' => 'Paket tour tidak ditemukan',
            ], 404);
        }

        return response()->json([
            'success' => true,
            'message' => 'Detail paket tour berhasil diambil',
            'data' => $package,
        ]);
    }

    /**
     * Memperbarui data paket tour berdasarkan ID (khusus admin).
     */
    public function update(Request $request, int $id): JsonResponse
    {
        $package = TourPackage::find($id);

        if (!$package) {
            return response()->json([
                'success' => false,
                'message' => 'Paket tour tidak ditemukan',
            ], 404);
        }

        $validated = $request->validate([
            'destination_id' => ['sometimes', 'required', 'integer', 'exists:destinations,id'],
            'name' => ['sometimes', 'required', 'string', 'max:150'],
            'description' => ['sometimes', 'required', 'string'],
            'price' => ['sometimes', 'required', 'numeric', 'min:0'],
            'duration_days' => ['sometimes', 'required', 'integer', 'min:1'],
            'quota' => ['sometimes', 'required', 'integer', 'min:1'],
            'image' => ['nullable', 'string', 'max:255'],
            'is_active' => ['sometimes', 'boolean'],
        ]);

        if (array_key_exists('name', $validated) && $validated['name'] !== $package->name) {
            $validated['slug'] = $this->generateUniqueSlug($validated['name'], $package->id);
        }

        $package->update($validated);
        $package->load('destination');

        return response()->json([
            'success' => true,
            'message' => 'Paket tour berhasil diperbarui',
            'data' => $package,
        ]);
    }

    /**
     * Menghapus paket tour berdasarkan ID (khusus admin).
     */
    public function destroy(int $id): JsonResponse
    {
        $package = TourPackage::find($id);

        if (!$package) {
            return response()->json([
                'success' => false,
                'message' => 'Paket tour tidak ditemukan',
            ], 404);
        }

        $package->delete();

        return response()->json([
            'success' => true,
            'message' => 'Paket tour berhasil dihapus',
        ]);
    }

    /**
     * Menghasilkan slug unik berbasis nama paket (-1, -2, dst. jika sudah ada).
     */
    private function generateUniqueSlug(string $name, ?int $ignoreId = null): string
    {
        $baseSlug = Str::slug($name);
        $slug = $baseSlug;
        $counter = 1;

        while (
            TourPackage::where('slug', $slug)
                ->when($ignoreId, fn ($q) => $q->where('id', '!=', $ignoreId))
                ->exists()
        ) {
            $slug = $baseSlug . '-' . $counter;
            $counter++;
        }

        return $slug;
    }
}


Routes (routes/api.php)

<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\DestinationController;
use App\Http\Controllers\Api\ProfileController;
use App\Http\Controllers\Api\TourPackageController;
use Illuminate\Support\Facades\Route;

// Authentication
Route::prefix('auth')->group(function () {
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login', [AuthController::class, 'login']);
    Route::middleware(['auth:sanctum'])->group(function () {
        Route::post('/logout', [AuthController::class, 'logout']);
    });
});

// Public destinations
Route::get('/destinations', [DestinationController::class, 'index']);
Route::get('/destinations/{slug}', [DestinationController::class, 'show']);

// Public tour packages
Route::get('/tour-packages', [TourPackageController::class, 'index']);
Route::get('/tour-packages/{slug}', [TourPackageController::class, 'show']);

// Authenticated profile
Route::middleware(['auth:sanctum'])->group(function () {
    Route::get('/profile', [ProfileController::class, 'show']);
});

// Admin-only routes
Route::middleware(['auth:sanctum', 'role:admin'])->group(function () {
    Route::post('/destinations', [DestinationController::class, 'store']);
    Route::match(['put', 'patch'], '/destinations/{id}', [DestinationController::class, 'update']);
    Route::delete('/destinations/{id}', [DestinationController::class, 'destroy']);

    Route::post('/tour-packages', [TourPackageController::class, 'store']);
    Route::match(['put', 'patch'], '/tour-packages/{id}', [TourPackageController::class, 'update']);
    Route::delete('/tour-packages/{id}', [TourPackageController::class, 'destroy']);
});


7. Contoh Request & Response

Tambah Paket Tour (POST /api/tour-packages)

POST /api/tour-packages
Authorization: Bearer <token_sanctum_admin>
Accept: application/json
Content-Type: application/json


{
  "destination_id": 1,
  "name": "Open Trip Midnight Ijen",
  "description": "Paket wisata kawah ijen lengkap dengan pemandu lokal dan perlengkapan standar.",
  "price": 350000,
  "duration_days": 1,
  "quota": 15,
  "image": "midnight-ijen.jpg",
  "is_active": true
}


Response (201 Created):

{
  "success": true,
  "message": "Paket tour berhasil ditambahkan",
  "data": {
    "id": 1,
    "destination_id": 1,
    "name": "Open Trip Midnight Ijen",
    "slug": "open-trip-midnight-ijen",
    "description": "Paket wisata kawah ijen lengkap dengan pemandu lokal dan perlengkapan standar.",
    "price": "350000.00",
    "duration_days": 1,
    "quota": 15,
    "image": "midnight-ijen.jpg",
    "is_active": true,
    "created_at": "2026-12-01T15:30:00.000000Z",
    "updated_at": "2026-12-01T15:30:00.000000Z",
    "destination": {
      "id": 1,
      "name": "Kawah Ijen",
      "slug": "kawah-ijen",
      "location": "Bondowoso / Banyuwangi",
      "image": "kawah-ijen.jpg"
    }
  }
}


Filter Paket Tour (GET /api/tour-packages?destination_id=1&only_active=true)

GET /api/tour-packages?destination_id=1&only_active=true
Accept: application/json


Response (200 OK):

{
  "success": true,
  "message": "Daftar paket tour berhasil diambil",
  "data": [
    {
      "id": 1,
      "destination_id": 1,
      "name": "Open Trip Midnight Ijen",
      "slug": "open-trip-midnight-ijen",
      "description": "Paket wisata kawah ijen lengkap dengan pemandu lokal dan perlengkapan standar.",
      "price": "350000.00",
      "duration_days": 1,
      "quota": 15,
      "image": "midnight-ijen.jpg",
      "is_active": true,
      "destination": {
        "id": 1,
        "name": "Kawah Ijen",
        "slug": "kawah-ijen",
        "location": "Bondowoso / Banyuwangi",
        "image": "kawah-ijen.jpg"
      }
    }
  ]
}


Perbarui Paket Tour (PATCH /api/tour-packages/{id})

PATCH /api/tour-packages/1
Authorization: Bearer <token_sanctum_admin>
Accept: application/json
Content-Type: application/json


{
  "price": 375000,
  "is_active": false
}


Response (200 OK):

{
  "success": true,
  "message": "Paket tour berhasil diperbarui",
  "data": {
    "id": 1,
    "destination_id": 1,
    "name": "Open Trip Midnight Ijen",
    "slug": "open-trip-midnight-ijen",
    "description": "Paket wisata kawah ijen lengkap dengan pemandu lokal dan perlengkapan standar.",
    "price": "375000.00",
    "duration_days": 1,
    "quota": 15,
    "image": "midnight-ijen.jpg",
    "is_active": false,
    "destination": {
      "id": 1,
      "name": "Kawah Ijen",
      "slug": "kawah-ijen",
      "location": "Bondowoso / Banyuwangi",
      "image": "kawah-ijen.jpg"
    }
  }
}


Hapus Paket Tour (DELETE /api/tour-packages/{id})

DELETE /api/tour-packages/1
Authorization: Bearer <token_sanctum_admin>
Accept: application/json


Response (200 OK):

{
  "success": true,
  "message": "Paket tour berhasil dihapus"
}


8. Kode HTTP Status & Penanganan Error

Status Code

Keterangan

200 OK

Request berhasil diproses (ambil data, update, atau hapus)

201 Created

Resource baru berhasil dibuat di database

401 Unauthorized

Token Sanctum tidak dikirim atau tidak valid pada endpoint terproteksi

403 Forbidden

Pengguna terautentikasi tetapi tidak memiliki role admin

404 Not Found

Data dengan slug atau id yang diminta tidak ditemukan

422 Unprocessable Entity

Gagal validasi input (misalnya destination_id tidak ada di destinations atau nilai tidak memenuhi aturan)

Lisensi

Proyek ini menggunakan lisensi MIT.
