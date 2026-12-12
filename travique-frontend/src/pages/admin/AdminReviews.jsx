
import { useEffect, useState } from "react";

// Mengambil fungsi API ulasan
import {
    getReviews,
    deleteReview,
} from "../../api/reviewApi";

// Mengambil komponen halaman Admin Reviews
import ReviewSearch from "../../components/admin/reviews/ReviewSearch";
import ReviewTable from "../../components/admin/reviews/ReviewTable";
import ReviewDeleteModal from "../../components/admin/reviews/ReviewDeleteModal";

// Halaman utama pengelolaan ulasan
const AdminReviews = () => {

    // Menyimpan seluruh data ulasan dari backend
    const [reviews, setReviews] = useState([]);

    // Menyimpan kata kunci pencarian
    const [search, setSearch] = useState("");

    // Mengatur kondisi loading data
    const [loading, setLoading] = useState(true);

    // Mengatur kondisi proses penghapusan
    const [deleting, setDeleting] = useState(false);

    // Menyimpan ulasan yang dipilih untuk dihapus
    const [deleteTarget, setDeleteTarget] = useState(null);

    // Menyimpan pesan error
    const [error, setError] = useState("");

    // Mengambil daftar ulasan dari backend
    // const fetchReviews = async () => {
    //     try {
    //         const data = await getReviews();
    //         setReviews(data);
    //     } catch (error) {
    //         console.error("Gagal mengambil ulasan:", error);
    //         setError(
    //             error.response?.data?.message ||
    //             "Gagal mengambil data ulasan."
    //         );
    //     }
    // };

    // Mengambil data ketika halaman pertama kali dibuka
    useEffect(() => {
        let ignore = false;

        const loadReviews = async () => {
            try {
                const data = await getReviews();

                // Memperbarui state jika komponen masih aktif
                if (!ignore) {
                    setReviews(data);
                }
            } catch (error) {
                console.error("Gagal mengambil ulasan:", error);

                if (!ignore) {
                    setError(
                        error.response?.data?.message ||
                        "Gagal mengambil data ulasan."
                    );
                }
            } finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        };

        loadReviews();

        // Mencegah pembaruan state setelah komponen dilepas
        return () => {
            ignore = true;
        };
    }, []);

    // Membuka modal konfirmasi penghapusan
    const handleDelete = (review) => {
        setDeleteTarget(review);
        setError("");
    };

    // Menjalankan proses penghapusan ulasan
    const handleConfirmDelete = async () => {
        if (!deleteTarget) return;

        try {
            setDeleting(true);
            setError("");

            // Mengirim permintaan hapus ke backend
            await deleteReview(deleteTarget.id);

            // Menghapus data dari tampilan tanpa mengambil ulang seluruh data
            setReviews((previous) =>
                previous.filter(
                    (item) => item.id !== deleteTarget.id
                )
            );

            // Menutup modal setelah berhasil
            setDeleteTarget(null);

        } catch (error) {
            console.error("Gagal menghapus ulasan:", error);

            setError(
                error.response?.data?.message ||
                "Gagal menghapus ulasan."
            );
        } finally {
            setDeleting(false);
        }
    };

    // Menutup modal konfirmasi
    const handleCloseModal = () => {
        if (deleting) return;

        setDeleteTarget(null);
        setError("");
    };

    // Memfilter ulasan berdasarkan nama user, paket, atau komentar
    const filteredReviews = reviews.filter((review) => {
        const keyword = search.toLowerCase();

        return (
            review.user?.name?.toLowerCase().includes(keyword) ||
            review.tour_package?.name?.toLowerCase().includes(keyword) ||
            review.comment?.toLowerCase().includes(keyword)
        );
    });

    return (
        <div className="space-y-8">

            {/* Header halaman */}
            <section>
                <p className="mb-2 text-xs font-semibold tracking-wider text-[#0264D3]">
                    MANAGEMENT
                </p>

                <h1 className="text-2xl font-bold tracking-tight text-[#172B3A]">
                    Reviews
                </h1>

                <p className="mt-2 text-sm text-[#78838B]">
                    Kelola ulasan dan rating yang diberikan oleh pengguna Travique.
                </p>
            </section>

            {/* Pesan error */}
            {error && !deleteTarget && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                    {error}
                </div>
            )}

            {/* Daftar ulasan */}
            <section className="overflow-hidden rounded-xl border border-[#E7E5DF] bg-white">

                {/* Header tabel dan pencarian */}
                <div className="flex flex-col justify-between gap-4 border-b border-[#E7E5DF] p-5 sm:flex-row sm:items-center">

                    <div>
                        <h2 className="font-bold text-[#172B3A]">
                            Daftar Ulasan
                        </h2>

                        <p className="mt-1 text-xs text-[#78838B]">
                            Total {reviews.length} ulasan
                        </p>
                    </div>

                    <ReviewSearch
                        search={search}
                        onSearchChange={setSearch}
                    />

                </div>

                {/* Tabel ulasan */}
                <ReviewTable
                    reviews={filteredReviews}
                    loading={loading}
                    onDelete={handleDelete}
                />

            </section>

            {/* Modal konfirmasi penghapusan */}
            <ReviewDeleteModal
                review={deleteTarget}
                deleting={deleting}
                onConfirm={handleConfirmDelete}
                onClose={handleCloseModal}
            />

            {/* Pesan error ketika penghapusan gagal */}
            {error && deleteTarget && (
                <div className="fixed bottom-5 right-5 z-[60] max-w-md rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600 shadow-lg">
                    {error}
                </div>
            )}

        </div>
    );
};

export default AdminReviews;
