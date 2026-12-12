<?php
namespace Database\Seeders;

use App\Models\Review;
use App\Models\User;
use App\Models\TourPackage;
use Illuminate\Database\Seeder;

class ReviewSeeder extends Seeder
{
    public function run(): void
    {
        // Mengambil data user dan paket wisata
        $users = User::all();
        $tourPackages = TourPackage::all();

        if ($users->isEmpty() || $tourPackages->isEmpty()) {
            $this->command->warn('Data user atau paket wisata belum tersedia.');
            return;
        }

        $comments = [
            'Pengalaman wisata yang sangat menyenangkan!',
            'Pelayanannya bagus dan destinasi wisatanya indah.',
            'Perjalanan cukup nyaman dan terorganisir.',
            'Harga sesuai dengan fasilitas yang diberikan.',
            'Pemandangan yang luar biasa, sangat direkomendasikan!',
            'Paket wisata yang menarik dan menyenangkan.',
            'Pemandunya ramah dan informatif.',
            'Pengalaman liburan yang tidak terlupakan.',
            'Fasilitas cukup lengkap dan perjalanan lancar.',
            'Sangat puas dengan pengalaman wisata ini.',
        ];

        $totalCreated = 0;

        foreach ($users as $user) {
            foreach ($tourPackages as $package) {

                if ($totalCreated >= 10) {
                    break 2;
                }

                // Membuat review jika kombinasi user dan paket belum ada
                Review::firstOrCreate(
                    [
                        'user_id' => $user->id,
                        'tour_package_id' => $package->id,
                    ],
                    [
                        'rating' => rand(3, 5),
                        'comment' => $comments[$totalCreated],
                    ]
                );

                $totalCreated++;
            }
        }

        $this->command->info('Pemeriksaan data review selesai.');
    }
}
