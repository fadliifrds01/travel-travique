# Dokumentasi API Travique

**Backend:** Laravel\
**File routing:** `routes/api.php`\
**Autentikasi:** Laravel Sanctum\
**Format data:** JSON

> Dokumentasi ini disusun berdasarkan deklarasi route yang tersedia di
> `routes/api.php`. Detail validasi, struktur respons, parameter
> request, dan aturan bisnis tetap mengikuti implementasi masing-masing
> controller.

## 1. Konfigurasi dasar

Semua endpoint pada file `routes/api.php` menggunakan prefix `/api`
secara otomatis pada konfigurasi Laravel standar.

Contoh alamat lokal jika backend dijalankan pada port `8000`:

``` text
http://127.0.0.1:8000/api
```

Sesuaikan host dan port dengan konfigurasi lingkungan masing-masing.

Untuk endpoint yang membutuhkan autentikasi, kirim token Sanctum melalui
header:

``` http
Authorization: Bearer <TOKEN>
Accept: application/json
```

Untuk request yang mengirim data JSON, sertakan:

``` http
Content-Type: application/json
```

## 2. Ringkasan endpoint

  -------------------------------------------------------------------------------
  Metode            Endpoint                  Akses             Fungsi
  ----------------- ------------------------- ----------------- -----------------
  POST              `/auth/register`          Publik            Registrasi akun

  POST              `/auth/login`             Publik            Login

  POST              `/auth/logout`            Login             Logout

  GET               `/destinations`           Publik            Mengambil daftar
                                                                destinasi

  GET               `/destinations/{slug}`    Publik            Mengambil detail
                                                                destinasi
                                                                berdasarkan slug

  POST              `/destinations`           Admin             Menambahkan
                                                                destinasi

  PUT/PATCH         `/destinations/{id}`      Admin             Memperbarui
                                                                destinasi

  DELETE            `/destinations/{id}`      Admin             Menghapus
                                                                destinasi

  GET               `/tour-packages`          Publik            Mengambil daftar
                                                                paket wisata

  GET               `/tour-packages/{slug}`   Publik            Mengambil detail
                                                                paket wisata
                                                                berdasarkan slug

  POST              `/tour-packages`          Admin             Menambahkan paket
                                                                wisata

  PUT/PATCH         `/tour-packages/{id}`     Admin             Memperbarui paket
                                                                wisata

  DELETE            `/tour-packages/{id}`     Admin             Menghapus paket
                                                                wisata

  GET               `/reviews`                Publik            Mengambil daftar
                                                                ulasan

  GET               `/reviews/{id}`           Publik            Mengambil detail
                                                                ulasan

  POST              `/reviews`                Login             Menambahkan
                                                                ulasan

  PUT/PATCH         `/reviews/{id}`           Login             Memperbarui
                                                                ulasan milik
                                                                sendiri

  DELETE            `/reviews/{id}`           Login             Menghapus ulasan
                                                                milik sendiri

  GET               `/profile`                Login             Mengambil profil
                                                                pengguna
  -------------------------------------------------------------------------------

## 3. Authentication

### 3.1 Registrasi

-   **Metode:** `POST`
-   **Endpoint:** `/api/auth/register`
-   **Akses:** Publik
-   **Controller:** `AuthController::register`

Digunakan untuk membuat akun baru. Nama field, aturan validasi, dan
bentuk respons mengikuti implementasi `register()` pada
`AuthController`.

### 3.2 Login

-   **Metode:** `POST`
-   **Endpoint:** `/api/auth/login`
-   **Akses:** Publik
-   **Controller:** `AuthController::login`

Digunakan untuk melakukan autentikasi dan memperoleh token akses jika
proses login berhasil. Detail field login dan format respons mengikuti
implementasi `login()` pada `AuthController`.

Contoh header untuk request terautentikasi setelah token diperoleh:

``` http
Authorization: Bearer <TOKEN>
Accept: application/json
```

### 3.3 Logout

-   **Metode:** `POST`
-   **Endpoint:** `/api/auth/logout`
-   **Akses:** Pengguna yang sudah login
-   **Middleware:** `auth:sanctum`
-   **Controller:** `AuthController::logout`

Digunakan untuk mengakhiri sesi/token autentikasi pengguna.

## 4. Destinations

### 4.1 Mengambil semua destinasi

-   **Metode:** `GET`
-   **Endpoint:** `/api/destinations`
-   **Akses:** Publik
-   **Controller:** `DestinationController::index`

Mengambil daftar destinasi yang tersedia.

### 4.2 Mengambil detail destinasi

-   **Metode:** `GET`
-   **Endpoint:** `/api/destinations/{slug}`
-   **Akses:** Publik
-   **Controller:** `DestinationController::show`

Parameter path:

  Parameter   Keterangan
  ----------- ---------------------------------------
  `slug`      Slug destinasi yang ingin ditampilkan

### 4.3 Menambahkan destinasi

-   **Metode:** `POST`
-   **Endpoint:** `/api/destinations`
-   **Akses:** Admin
-   **Controller:** `DestinationController::store`

Digunakan admin untuk menambahkan destinasi baru.

### 4.4 Memperbarui destinasi

-   **Metode:** `PUT` atau `PATCH`
-   **Endpoint:** `/api/destinations/{id}`
-   **Akses:** Admin
-   **Controller:** `DestinationController::update`

Parameter path:

  Parameter   Keterangan
  ----------- -----------------------------------
  `id`        ID destinasi yang akan diperbarui

### 4.5 Menghapus destinasi

-   **Metode:** `DELETE`
-   **Endpoint:** `/api/destinations/{id}`
-   **Akses:** Admin
-   **Controller:** `DestinationController::destroy`

Parameter path:

  Parameter   Keterangan
  ----------- --------------------------------
  `id`        ID destinasi yang akan dihapus

## 5. Tour Packages

### 5.1 Mengambil semua paket wisata

-   **Metode:** `GET`
-   **Endpoint:** `/api/tour-packages`
-   **Akses:** Publik
-   **Controller:** `TourPackageController::index`

Mengambil daftar paket wisata yang tersedia.

### 5.2 Mengambil detail paket wisata

-   **Metode:** `GET`
-   **Endpoint:** `/api/tour-packages/{slug}`
-   **Akses:** Publik
-   **Controller:** `TourPackageController::show`

Parameter path:

  Parameter   Keterangan
  ----------- ------------------------------------------
  `slug`      Slug paket wisata yang ingin ditampilkan

### 5.3 Menambahkan paket wisata

-   **Metode:** `POST`
-   **Endpoint:** `/api/tour-packages`
-   **Akses:** Admin
-   **Controller:** `TourPackageController::store`

Digunakan admin untuk menambahkan paket wisata baru.

### 5.4 Memperbarui paket wisata

-   **Metode:** `PUT` atau `PATCH`
-   **Endpoint:** `/api/tour-packages/{id}`
-   **Akses:** Admin
-   **Controller:** `TourPackageController::update`

Parameter path:

  Parameter   Keterangan
  ----------- --------------------------------------
  `id`        ID paket wisata yang akan diperbarui

### 5.5 Menghapus paket wisata

-   **Metode:** `DELETE`
-   **Endpoint:** `/api/tour-packages/{id}`
-   **Akses:** Admin
-   **Controller:** `TourPackageController::destroy`

Parameter path:

  Parameter   Keterangan
  ----------- -----------------------------------
  `id`        ID paket wisata yang akan dihapus

## 6. Reviews

### 6.1 Mengambil semua ulasan

-   **Metode:** `GET`
-   **Endpoint:** `/api/reviews`
-   **Akses:** Publik
-   **Controller:** `ReviewController::index`

Mengambil daftar ulasan yang tersedia.

### 6.2 Mengambil detail ulasan

-   **Metode:** `GET`
-   **Endpoint:** `/api/reviews/{id}`
-   **Akses:** Publik
-   **Controller:** `ReviewController::show`

Parameter path:

  Parameter   Keterangan
  ----------- ----------------------------------
  `id`        ID ulasan yang ingin ditampilkan

### 6.3 Menambahkan ulasan

-   **Metode:** `POST`
-   **Endpoint:** `/api/reviews`
-   **Akses:** Pengguna yang sudah login
-   **Middleware:** `auth:sanctum`
-   **Controller:** `ReviewController::store`

Digunakan pengguna terautentikasi untuk membuat ulasan.

### 6.4 Memperbarui ulasan

-   **Metode:** `PUT` atau `PATCH`
-   **Endpoint:** `/api/reviews/{id}`
-   **Akses:** Pengguna yang sudah login
-   **Middleware:** `auth:sanctum`
-   **Controller:** `ReviewController::update`

Digunakan pengguna untuk memperbarui ulasannya sendiri.

### 6.5 Menghapus ulasan

-   **Metode:** `DELETE`
-   **Endpoint:** `/api/reviews/{id}`
-   **Akses:** Pengguna yang sudah login
-   **Middleware:** `auth:sanctum`
-   **Controller:** `ReviewController::destroy`

Digunakan pengguna untuk menghapus ulasannya sendiri.

> Route ulasan tidak menggunakan middleware `role:admin`. Pembatasan
> agar pengguna hanya dapat mengubah atau menghapus ulasannya sendiri
> perlu dipastikan di controller atau policy.

## 7. Profile

### Mengambil profil pengguna

-   **Metode:** `GET`
-   **Endpoint:** `/api/profile`
-   **Akses:** Pengguna yang sudah login
-   **Middleware:** `auth:sanctum`
-   **Controller:** `ProfileController::show`

Mengambil informasi profil dari pengguna yang sedang terautentikasi.

## 8. Hak akses

  -----------------------------------------------------------------------
  Jenis akses                         Endpoint
  ----------------------------------- -----------------------------------
  Publik                              Registrasi, login, daftar/detail
                                      destinasi, daftar/detail paket
                                      wisata, daftar/detail ulasan

  Pengguna login                      Logout, profil, membuat ulasan,
                                      memperbarui ulasan sendiri,
                                      menghapus ulasan sendiri

  Admin                               Semua endpoint admin untuk membuat,
                                      memperbarui, dan menghapus
                                      destinasi serta paket wisata
  -----------------------------------------------------------------------

Endpoint admin dilindungi oleh dua middleware:

``` php
Route::middleware(['auth:sanctum', 'role:admin'])->group(function () {
    // Admin routes
});
```

Artinya, request harus memiliki token Sanctum yang valid dan akun yang
sedang login harus memiliki role `admin`.

## 9. Catatan untuk pengembangan Dashboard Admin

Berdasarkan route yang tersedia saat ini, belum ada endpoint khusus
untuk mengambil ringkasan statistik Dashboard, seperti:

-   Total destinasi.
-   Total paket wisata.
-   Total ulasan.
-   Rata-rata rating.

Data tersebut belum dapat dianggap tersedia melalui endpoint khusus
Dashboard. Jika Dashboard akan menggunakan data aktual dari database,
backend perlu ditambahkan endpoint ringkasan, misalnya:

``` text
GET /api/admin/dashboard
```

Endpoint tersebut belum terdaftar dan **belum tersedia** pada
`routes/api.php` yang menjadi dasar dokumentasi ini. Implementasi
berikutnya perlu menentukan query agregasi dan format respons di
controller.

## 10. Hal yang belum dirinci dalam dokumentasi ini

Karena dokumentasi ini hanya berdasarkan file `routes/api.php`,
informasi berikut belum dapat dipastikan:

-   Field wajib dan opsional untuk setiap request.
-   Aturan validasi tiap field.
-   Contoh JSON request dan response.
-   Format pagination dan filter.
-   Struktur pesan error.
-   Detail kebijakan otorisasi pada controller atau policy.

Untuk melengkapi bagian tersebut, periksa implementasi controller dan
model terkait.
