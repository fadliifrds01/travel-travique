<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Destination;
use Illuminate\Support\Str;

class DestinationSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $destinations = [
            [
                'name' => 'Raja Ampat',
                'description' => 'Kepulauan di Papua Barat yang terkenal dengan keanekaragaman hayati laut terkaya di dunia.',
                'location' => 'Papua Barat, Indonesia',
            ],
            [
                'name' => 'Pulau Komodo',
                'description' => 'Habitat asli komodo purba yang dikelilingi gugusan pulau eksotis dan pantai pasir pink.',
                'location' => 'Nusa Tenggara Timur, Indonesia',
            ],
            [
                'name' => 'Gunung Bromo',
                'description' => 'Gunung berapi aktif yang menawarkan pemandangan matahari terbit spektakuler dan lautan pasir.',
                'location' => 'Jawa Timur, Indonesia',
            ],
            [
                'name' => 'Danau Toba',
                'description' => 'Danau vulkanik terbesar di Asia Tenggara dengan Pulau Samosir di tengahnya.',
                'location' => 'Sumatera Utara, Indonesia',
            ],
            [
                'name' => 'Candi Borobudur',
                'description' => 'Candi Buddha terbesar di dunia yang merupakan salah satu situs warisan budaya UNESCO.',
                'location' => 'Jawa Tengah, Indonesia',
            ],
            [
                'name' => 'Ubud Bali',
                'description' => 'Pusat seni dan budaya di Bali dengan lanskap terasering sawah yang hijau menenangkan.',
                'location' => 'Bali, Indonesia',
            ],
            [
                'name' => 'Wakatobi',
                'description' => 'Surga bawah air dunia dengan terumbu karang yang sangat terjaga dan air laut yang jernih.',
                'location' => 'Sulawesi Tenggara, Indonesia',
            ],
            [
                'name' => 'Kepulauan Derawan',
                'description' => 'Kawasan wisata bahari yang terkenal dengan ubur-ubur tanpa sengat dan penyu hijau.',
                'location' => 'Kalimantan Timur, Indonesia',
            ],
            [
                'name' => 'Gunung Rinjani',
                'description' => 'Gunung berapi tertinggi kedua di Indonesia dengan Danau Segara Anak di kalderanya.',
                'location' => 'Lombok, Nusa Tenggara Barat, Indonesia',
            ],
            [
                'name' => 'Kawah Ijen',
                'description' => 'Terkenal dengan fenomena alam api biru (blue fire) dan danau kawah asam berwarna hijau.',
                'location' => 'Jawa Timur, Indonesia',
            ],
            [
                'name' => 'Taman Nasional Bunaken',
                'description' => 'Destinasi wisata bahari kelas dunia dengan dinding terumbu karang vertikal yang megah.',
                'location' => 'Sulawesi Utara, Indonesia',
            ],
            [
                'name' => 'Kepulauan Mentawai',
                'description' => 'Destinasi impian bagi para peselancar profesional dari seluruh penjuru dunia.',
                'location' => 'Sumatera Barat, Indonesia',
            ],
            [
                'name' => 'Kintamani',
                'description' => 'Kawasan pegunungan berhawa sejuk dengan pemandangan langsung ke Gunung dan Danau Batur.',
                'location' => 'Bali, Indonesia',
            ],
            [
                'name' => 'Belitung',
                'description' => 'Pulau eksotis yang dihiasi batuan granit raksasa di sepanjang pantai pasir putihnya.',
                'location' => 'Bangka Belitung, Indonesia',
            ],
            [
                'name' => 'Tana Toraja',
                'description' => 'Kawasan dataran tinggi dengan kebudayaan adat istiadat dan rumah tradisional Tongkonan yang unik.',
                'location' => 'Sulawesi Selatan, Indonesia',
            ],
        ];

        foreach ($destinations as $destination) {
            Destination::create([
                'name' => $destination['name'],
                'slug' => Str::slug($destination['name']), // Otomatis membuat slug yang ramah URL
                'description' => $destination['description'],
                'location' => $destination['location'],
                'image' => null, // Dikosongkan dulu karena berupa seeder dummy
            ]);
        }
    }
}
