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
            // --- Papua & Maluku ---
            [
                'name' => 'Raja Ampat',
                'description' => 'Kepulauan di Papua Barat yang terkenal dengan keanekaragaman hayati laut terkaya di dunia.',
                'location' => 'Papua Barat, Indonesia',
            ],
            [
                'name' => 'Taman Nasional Teluk Cenderawasih',
                'description' => 'Kawasan konservasi laut terbesar di Indonesia tempat berinteraksi dengan hiu paus.',
                'location' => 'Papua, Indonesia',
            ],
            [
                'name' => 'Kepulauan Banda',
                'description' => 'Kepulauan bersejarah penghasil pala dunia dengan pemandangan bawah laut yang memukau.',
                'location' => 'Maluku, Indonesia',
            ],
            [
                'name' => 'Pantai Ora',
                'description' => 'Surga tersembunyi di Maluku Tengah dengan resor di atas air dan air laut yang sangat jernih.',
                'location' => 'Maluku Tengah, Indonesia',
            ],

            // --- Nusa Tenggara ---
            [
                'name' => 'Pulau Komodo',
                'description' => 'Habitat asli komodo purba yang dikelilingi gugusan pulau eksotis dan pantai pasir pink.',
                'location' => 'Nusa Tenggara Timur, Indonesia',
            ],
            [
                'name' => 'Gunung Rinjani',
                'description' => 'Gunung berapi tertinggi kedua di Indonesia dengan Danau Segara Anak di kalderanya.',
                'location' => 'Lombok, Nusa Tenggara Barat, Indonesia',
            ],
            [
                'name' => 'Desa Adat Wae Rebo',
                'description' => 'Desa tradisional Manggarai yang unik dengan rumah kerucut Mbaru Niang di atas awan.',
                'location' => 'Flores, Nusa Tenggara Timur, Indonesia',
            ],
            [
                'name' => 'Pantai Pink Lombok',
                'description' => 'Pantai unik berpasir merah muda yang terbentuk dari serpihan koral merah.',
                'location' => 'Lombok Timur, Nusa Tenggara Barat, Indonesia',
            ],
            [
                'name' => 'Gili Trawangan',
                'description' => 'Pulau kecil yang terkenal dengan kehidupan malam, pantai berpasir putih, dan tanpa kendaraan bermotor.',
                'location' => 'Lombok, Nusa Tenggara Barat, Indonesia',
            ],
            [
                'name' => 'Kelimutu',
                'description' => 'Danau tiga warna di puncak gunung berapi yang airnya dapat berubah warna secara misterius.',
                'location' => 'Ende, Nusa Tenggara Timur, Indonesia',
            ],

            // --- Bali ---
            [
                'name' => 'Ubud Bali',
                'description' => 'Pusat seni dan budaya di Bali dengan lanskap terasering sawah yang hijau menenangkan.',
                'location' => 'Bali, Indonesia',
            ],
            [
                'name' => 'Kintamani',
                'description' => 'Kawasan pegunungan berhawa sejuk dengan pemandangan langsung ke Gunung dan Danau Batur.',
                'location' => 'Bali, Indonesia',
            ],
            [
                'name' => 'Pura Uluwatu',
                'description' => 'Pura suci di atas tebing curam menghadap Samudra Hindia, terkenal dengan tari Kecak.',
                'location' => 'Bali, Indonesia',
            ],
            [
                'name' => 'Nusa Penida',
                'description' => 'Pulau eksotis di sebelah tenggara Bali dengan tebing ikonik Kelingking Beach.',
                'location' => 'Klungkung, Bali, Indonesia',
            ],
            [
                'name' => 'Tanah Lot',
                'description' => 'Pura megah yang berdiri di atas batu karang besar di tengah laut, ikon matahari terbenam.',
                'location' => 'Tabanan, Bali, Indonesia',
            ],

            // --- Jawa ---
            [
                'name' => 'Gunung Bromo',
                'description' => 'Gunung berapi aktif yang menawarkan pemandangan matahari terbit spektakuler dan lautan pasir.',
                'location' => 'Jawa Timur, Indonesia',
            ],
            [
                'name' => 'Candi Borobudur',
                'description' => 'Candi Buddha terbesar di dunia yang merupakan salah satu situs warisan budaya UNESCO.',
                'location' => 'Jawa Tengah, Indonesia',
            ],
            [
                'name' => 'Kawah Ijen',
                'description' => 'Terkenal dengan fenomena alam api biru (blue fire) dan danau kawah asam berwarna hijau.',
                'location' => 'Jawa Timur, Indonesia',
            ],
            [
                'name' => 'Candi Prambanan',
                'description' => 'Kompleks candi Hindu terbesar di Indonesia yang dibangun pada abad ke-9.',
                'location' => 'Yogyakarta, Indonesia',
            ],
            [
                'name' => 'Kawasan Malioboro',
                'description' => 'Jantung kota Yogyakarta yang terkenal dengan pusat belanja suvenir, kuliner, dan seniman jalanan.',
                'location' => 'Yogyakarta, Indonesia',
            ],
            [
                'name' => 'Taman Nasional Ujung Kulon',
                'description' => 'Suaka alam terakhir bagi satwa langka Badak Jawa bercula satu.',
                'location' => 'Banten, Indonesia',
            ],
            [
                'name' => 'Kawah Putih Ciwidey',
                'description' => 'Danau kawah vulkanik di Bandung dengan air berwarna putih kehijauan yang eksotis.',
                'location' => 'Jawa Barat, Indonesia',
            ],
            [
                'name' => 'Green Canyon Pangandaran',
                'description' => 'Aliran sungai jernih yang membelah gua stalaktit dan stalakmit hijau.',
                'location' => 'Jawa Barat, Indonesia',
            ],
            [
                'name' => 'Dataran Tinggi Dieng',
                'description' => 'Kompleks dataran tinggi vulkanik dengan telaga warna dan candi-candi Hindu kuno.',
                'location' => 'Wonosobo, Jawa Tengah, Indonesia',
            ],
            [
                'name' => 'Kepulauan Karimunjawa',
                'description' => 'Gugusan pulau di Laut Jawa yang menawarkan keindahan terumbu karang dan hiu jinak.',
                'location' => 'Jepara, Jawa Tengah, Indonesia',
            ],

            // --- Sumatera ---
            [
                'name' => 'Danau Toba',
                'description' => 'Danau vulkanik terbesar di Asia Tenggara dengan Pulau Samosir di tengahnya.',
                'location' => 'Sumatera Utara, Indonesia',
            ],
            [
                'name' => 'Kepulauan Mentawai',
                'description' => 'Destinasi impian bagi para peselancar profesional dari seluruh penjuru dunia.',
                'location' => 'Sumatera Barat, Indonesia',
            ],
            [
                'name' => 'Bukit Lawang',
                'description' => 'Pintu gerbang utama Taman Nasional Gunung Leuser, habitat asli orangutan Sumatera.',
                'location' => 'Sumatera Utara, Indonesia',
            ],
            [
                'name' => 'Lembah Harau',
                'description' => 'Lembah subur yang diapit oleh tebing-tebing granit curam setinggi ratusan meter.',
                'location' => 'Sumatera Barat, Indonesia',
            ],
            [
                'name' => 'Pulau Weh',
                'description' => 'Pulau paling barat Indonesia yang menjadi surga bagi penyelam dan penikmat senja di KM Nol.',
                'location' => 'Sabang, Aceh, Indonesia',
            ],
            [
                'name' => 'Danau Ranau',
                'description' => 'Danau terbesar kedua di Sumatera yang diapit oleh pegunungan dan berlatar Gunung Seminung.',
                'location' => 'Lampung & Sumatera Selatan, Indonesia',
            ],
            [
                'name' => 'Istana Maimun',
                'description' => 'Istana Kesultanan Deli yang megah dengan memadukan arsitektur Melayu, Islam, dan Eropa.',
                'location' => 'Medan, Sumatera Utara, Indonesia',
            ],

            // --- Kalimantan ---
            [
                'name' => 'Kepulauan Derawan',
                'description' => 'Kawasan wisata bahari yang terkenal dengan ubur-ubur tanpa sengat dan penyu hijau.',
                'location' => 'Kalimantan Timur, Indonesia',
            ],
            [
                'name' => 'Taman Nasional Tanjung Putting',
                'description' => 'Pusat konservasi orangutan terbesar di dunia dengan susur sungai menggunakan perahu klotok.',
                'location' => 'Kalimantan Tengah, Indonesia',
            ],
            [
                'name' => 'Pasar Terapung Lok Baintan',
                'description' => 'Pasar tradisional unik di atas sungai di mana transaksi jual beli dilakukan menggunakan perahu jukung.',
                'location' => 'Banjarmasin, Kalimantan Selatan, Indonesia',
            ],
            [
                'name' => 'Balikpapan Arboretum',
                'description' => 'Hutan konservasi di tengah kota yang asri dan kaya akan flora serta fauna endemik.',
                'location' => 'Kalimantan Timur, Indonesia',
            ],
            [
                'name' => 'Pulau Kakaban',
                'description' => 'Pulau unik yang memiliki danau air payau penuh dengan ribuan ubur-ubur jinak tidak menyengat.',
                'location' => 'Berau, Kalimantan Timur, Indonesia',
            ],

            // --- Sulawesi ---
            [
                'name' => 'Wakatobi',
                'description' => 'Surga bawah air dunia dengan terumbu karang yang sangat terjaga dan air laut yang jernih.',
                'location' => 'Sulawesi Tenggara, Indonesia',
            ],
            [
                'name' => 'Taman Nasional Bunaken',
                'description' => 'Destinasi wisata bahari kelas dunia dengan dinding terumbu karang vertikal yang megah.',
                'location' => 'Sulawesi Utara, Indonesia',
            ],
            [
                'name' => 'Tana Toraja',
                'description' => 'Kawasan dataran tinggi dengan kebudayaan adat istiadat dan rumah tradisional Tongkonan yang unik.',
                'location' => 'Sulawesi Selatan, Indonesia',
            ],
            [
                'name' => 'Taman Nasional Lore Lindu',
                'description' => 'Kawasan cagar biosfer yang terkenal dengan patung-patung megalitikum purba misterius.',
                'location' => 'Sulawesi Tengah, Indonesia',
            ],
            [
                'name' => 'Pulau Samalona',
                'description' => 'Pulau kecil berpasir putih di dekat Makassar yang populer untuk snorkeling dan wisata bahari singkat.',
                'location' => 'Makassar, Sulawesi Selatan, Indonesia',
            ],
            [
                'name' => 'Taman Nasional Takabonerate',
                'description' => 'Kawasan atol terbesar ketiga di dunia dengan gugusan pulau karang dan laguna yang indah.',
                'location' => 'Sulawesi Selatan, Indonesia',
            ],

            // --- Kepulauan Riau & Bangka Belitung ---
            [
                'name' => 'Belitung',
                'description' => 'Pulau eksotis yang dihiasi batuan granit raksasa di sepanjang pantai pasir putihnya.',
                'location' => 'Bangka Belitung, Indonesia',
            ],
            [
                'name' => 'Pulau Bintan',
                'description' => 'Resor pantai mewah internasional dengan padang pasir buatan Gurun Pasir Busung.',
                'location' => 'Kepulauan Riau, Indonesia',
            ],
            [
                'name' => 'Pulau Batam',
                'description' => 'Pusat wisata belanja modern, jembatan ikonik Barelang, dan kuliner seafood segar.',
                'location' => 'Kepulauan Riau, Indonesia',
            ],
            [
                'name' => 'Pulau Penyengat',
                'description' => 'Pulau bersejarah pusat Kerajaan Riau-Lingga yang memiliki masjid megah dari putih telur.',
                'location' => 'Tanjungpinang, Kepulauan Riau, Indonesia',
            ],
            [
                'name' => 'Pantai Tanjung Tinggi',
                'description' => 'Lokasi syuting film Laskar Pelangi dengan hamparan batu granit artistik.',
                'location' => 'Belitung, Indonesia',
            ],

            // --- Tambahan Destinasi Favorit Lainnya ---
            [
                'name' => 'Kawah Putih High-Land',
                'description' => 'Kawasan wisata alam pegunungan sejuk dengan panorama kawah vulkanik menakjubkan.',
                'location' => 'Jawa Barat, Indonesia',
            ],
            [
                'name' => 'Dataran Tinggi Dieng',
                'description' => 'Kawasan vulkanik aktif dengan komplek candi Hindu tertua di Jawa.',
                'location' => 'Banjarnegara, Jawa Tengah, Indonesia',
            ],
            [
                'name' => 'Pantai Kuta Mandalika',
                'description' => 'Kawasan pariwisata super prioritas dengan sirkuit internasional dan pantai berpasir merica.',
                'location' => 'Lombok Tengah, Nusa Tenggara Barat, Indonesia',
            ],
        ];

        foreach ($destinations as $destination) {
            Destination::create([
                'name' => $destination['name'],
                'slug' => Str::slug($destination['name']), // Otomatis membuat slug unik/ramah URL
                'description' => $destination['description'],
                'location' => $destination['location'],
                'image' => null, // Dikosongkan untuk data seeder dummy
            ]);
        }
    }
}
