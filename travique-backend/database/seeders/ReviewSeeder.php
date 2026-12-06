<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\TourPackage;
use App\Models\Review;

class ReviewSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Ambil ID user dengan role 'user' (bukan admin)
        $userIds = User::where('role', 'user')->pluck('id')->toArray();
        // Ambil semua ID paket wisata yang tersedia
        $packageIds = TourPackage::pluck('id')->toArray();

        if (empty($userIds) || empty($packageIds)) {
            $this->command->warn('Data user atau tour_packages kosong! Jalankan UserSeeder dan TourPackageSeeder terlebih dahulu.');
            return;
        }

        $reviews = [
            [
                'rating' => 5,
                'comment' => 'Pengalaman liburan terbaik! Pemandu wisata sangat ramah, tepat waktu, dan spot wisatanya luar biasa indah.',
            ],
            [
                'rating' => 4,
                'comment' => 'Secara keseluruhan sangat memuaskan. Fasilitas penginapan bersih dan makanan enak, hanya saja jadwal agak padat.',
            ],
            [
                'rating' => 5,
                'comment' => 'Sangat recommended! Harga sesuai dengan pelayanan yang diberikan. Pasti akan booking lagi lewat Travique.',
            ],
            [
                'rating' => 5,
                'comment' => 'Pemandangan sunrise-nya tidak terlupakan. Semua kebutuhan selama perjalanan sudah diatur dengan rapi oleh tim.',
            ],
            [
                'rating' => 3,
                'comment' => 'Tempat wisatanya bagus sekali, namun waktu di lokasi agak terbatas karena perjalanan sempat macet.',
            ],
            [
                'rating' => 4,
                'comment' => 'Cocok untuk liburan keluarga. Anak-anak senang dan guide sangat sabar membantu selama tur.',
            ],
            [
                'rating' => 5,
                'comment' => 'Kapal dan peralatan snorkeling sangat terawat. Crew kapal juga sangat sigap menjaga keselamatan peserta.',
            ],
            [
                'rating' => 4,
                'comment' => 'Itinerary tersusun dengan baik sehingga tidak banyak waktu terbuang di jalan. Worth it!',
            ],
        ];

        foreach ($reviews as $index => $review) {
            // Memilih user_id dan tour_package_id secara bergantian
            $userId = $userIds[$index % count($userIds)];
            $packageId = $packageIds[$index % count($packageIds)];

            Review::create([
                'user_id' => $userId,
                'tour_package_id' => $packageId,
                'rating' => $review['rating'],
                'comment' => $review['comment'],
            ]);
        }
    }
}
