
import { useEffect, useState } from "react";
import StatCard from "../../components/admin/StatCard";
import { getDashboardStats } from "../../api/dashboardApi";

const AdminDashboard = () => {
    // Menyimpan data statistik dari API
    const [statistics, setStatistics] = useState({
        total_destinations: 0,
        total_tour_packages: 0,
        total_reviews: 0,
        average_rating: 0,
    });

    // Menyimpan status loading saat mengambil data
    const [loading, setLoading] = useState(true);

    // Mengambil statistik Dashboard dari Laravel
    useEffect(() => {
        const fetchDashboardStats = async () => {
            try {
                const data = await getDashboardStats();

                // Memperbarui statistik menggunakan data dari API
                setStatistics(data);
            } catch (error) {
                console.error("Gagal mengambil statistik dashboard:", error);
            } finally {
                // Menghentikan loading setelah proses selesai
                setLoading(false);
            }
        };

        fetchDashboardStats();
    }, []);

    // Data statistik yang akan ditampilkan pada kartu
    const statisticCards = [
        {
            title: "Total Destinations",
            value: statistics.total_destinations,
            description: "Destinasi tersedia",
        },
        {
            title: "Tour Packages",
            value: statistics.total_tour_packages,
            description: "Paket wisata tersedia",
        },
        {
            title: "Total Reviews",
            value: statistics.total_reviews,
            description: "Ulasan dari pengguna",
        },
        {
            title: "Average Rating",
            value: statistics.average_rating,
            description: "Rating keseluruhan",
        },
    ];

    return (
        <div className="space-y-8">

            {/* Heading dan sambutan dashboard */}
            <section>
                <p className="mb-2 text-xs font-semibold tracking-wider text-[#525252]">
                    OVERVIEW
                </p>

                <h1 className="text-2xl font-bold tracking-tight text-[#172B3A]">
                    Dashboard
                </h1>

                <p className="mt-2 text-sm text-[#78838B]">
                    Selamat datang kembali, Administrator.
                    Berikut ringkasan aktivitas Travique.
                </p>
            </section>

            {/* Kumpulan kartu statistik */}
            <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {statisticCards.map((item) => (
                    <StatCard
                        key={item.title}
                        title={item.title}
                        value={loading ? "..." : item.value}
                        description={item.description}
                    />
                ))}
            </section>

            {/* Bagian aktivitas terbaru */}
            <section className="rounded-xl border border-[#E7E5DF] bg-white p-6">
                <div className="mb-5">
                    <h2 className="text-base font-bold text-[#172B3A]">
                        Recent Activity
                    </h2>

                    <p className="mt-1 text-xs text-[#78838B]">
                        Aktivitas terbaru pada platform Travique.
                    </p>
                </div>

                {/* Placeholder sebelum fitur aktivitas dibuat */}
                <div className="flex min-h-36 items-center justify-center rounded-lg border border-dashed border-[#DFE3E5]">
                    <p className="text-sm text-[#9AA3A9]">
                        Belum ada aktivitas yang ditampilkan.
                    </p>
                </div>
            </section>

        </div>
    );
};

export default AdminDashboard;
