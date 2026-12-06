<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Destination;
use App\Models\TourPackage;
use Illuminate\Support\Str;

class TourPackageSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Ambil semua ID destinasi yang tersedia di database
        $destinationIds = Destination::pluck('id')->toArray();

        if (empty($destinationIds)) {
            $this->command->warn('Tabel destinations kosong! Jalankan DestinationSeeder terlebih dahulu.');
            return;
        }

        $packages = [
            [
                'name' => 'Paket Eksplorasi Raja Ampat 4 Hari 3 Malam',
                'description' => 'Menjelajahi Wayag, Piaynemo, dan snorkeling di spot terumbu karang terbaik.',
                'price' => 6500000,
                'duration_days' => 4,
                'quota' => 12,
                'is_active' => true,
            ],
            [
                'name' => 'Sailing Komodo Liveaboard 3D2N',
                'description' => 'Berlayar dengan kapal phinisi menuju Pulau Padar, Pink Beach, dan Manta Point.',
                'price' => 4200000,
                'duration_days' => 3,
                'quota' => 15,
                'is_active' => true,
            ],
            [
                'name' => 'Bromo Midnight Sunrise Tour',
                'description' => 'Perjalanan menikmati matahari terbit dari Penanjakan, Kawah Bromo, dan Pasir Berbisik.',
                'price' => 450000,
                'duration_days' => 1,
                'quota' => 25,
                'is_active' => true,
            ],
            [
                'name' => 'Paket Liburan Budaya & Alam Ubud 3D2N',
                'description' => 'Mengunjungi Tegalalang Rice Terrace, Monkey Forest, dan pertunjukan tari tradisional.',
                'price' => 2100000,
                'duration_days' => 3,
                'quota' => 20,
                'is_active' => true,
            ],
            [
                'name' => 'Pendakian Gunung Rinjani Via Sembalun 4D3N',
                'description' => 'Paket pendakian lengkap dengan porter, tenda, dan logistik menuju puncak Rinjani & Segara Anak.',
                'price' => 3200000,
                'duration_days' => 4,
                'quota' => 10,
                'is_active' => true,
            ],
            [
                'name' => 'Wisata Bahari Kepulauan Derawan & Kakaban 3D2N',
                'description' => 'Berenang bersama ubur-ubur tanpa sengat di Danau Kakaban dan melihat penyu di Sangalaki.',
                'price' => 2850000,
                'duration_days' => 3,
                'quota' => 16,
                'is_active' => true,
            ],
            [
                'name' => 'Paket Wisata Sejarah Borobudur & Prambanan',
                'description' => 'Tur edukasi sejarah menyusuri kemegahan candi warisan dunia di Jawa Tengah & Yogyakarta.',
                'price' => 750000,
                'duration_days' => 1,
                'quota' => 30,
                'is_active' => true,
            ],
            [
                'name' => 'Diving & Snorkeling Taman Nasional Bunaken 3D2N',
                'description' => 'Menyelami keindahan dinding karang vertikal Bunaken bersama instruktur bersertifikat.',
                'price' => 3500000,
                'duration_days' => 3,
                'quota' => 8,
                'is_active' => true,
            ],
            [
                'name' => 'Eksotisme Pulau Belitung Laskar Pelangi 3D2N',
                'description' => 'Island hopping ke Pulau Lengkuas, Pantai Tanjung Tinggi, dan Museum Kata Andrea Hirata.',
                'price' => 1950000,
                'duration_days' => 3,
                'quota' => 20,
                'is_active' => true,
            ],
            [
                'name' => 'Open Trip Kawah Ijen Blue Fire',
                'description' => 'Trekking dini hari menyaksikan fenomena api biru langka dan danau kawah belerang.',
                'price' => 350000,
                'duration_days' => 1,
                'quota' => 20,
                'is_active' => true,
            ],
        ];

        foreach ($packages as $index => $package) {
            // Mengambil destination_id secara berurutan atau acak dari ID yang ada
            $destinationId = $destinationIds[$index % count($destinationIds)];

            TourPackage::create([
                'destination_id'    => $destinationId,
                'name'              => $package['name'],
                'slug'              => Str::slug($package['name']),
                'description'       => $package['description'],
                'price'             => $package['price'],
                'duration_days'     => $package['duration_days'],
                'quota'             => $package['quota'],
                'is_active'         => $package['is_active'],
                'image'             => null,
            ]);
        }
    }
}
