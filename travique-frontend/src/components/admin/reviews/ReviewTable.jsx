
const ReviewTable = ({ reviews, loading, onDelete }) => {

    // Mengubah format tanggal menjadi format Indonesia
    const formatDate = (date) => {
        if (!date) return "-";

        return new Date(date).toLocaleDateString("id-ID", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    };

    return (
        <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">

                {/* Header tabel */}
                <thead className="border-b border-[#E7E5DF] bg-[#FAFAF8]">
                    <tr className="text-xs font-semibold uppercase tracking-wider text-[#78838B]">
                        <th className="px-6 py-4">Pengguna</th>
                        <th className="px-6 py-4">Paket Wisata</th>
                        <th className="px-6 py-4">Rating</th>
                        <th className="px-6 py-4">Komentar</th>
                        <th className="px-6 py-4">Tanggal</th>
                        <th className="px-6 py-4 text-center">Aksi</th>
                    </tr>
                </thead>

                <tbody className="divide-y divide-[#E7E5DF]">

                    {/* Kondisi ketika data sedang dimuat */}
                    {loading ? (
                        <tr>
                            <td colSpan="6" className="px-6 py-12 text-center text-sm text-[#78838B]">
                                Memuat data ulasan...
                            </td>
                        </tr>
                    ) : reviews.length === 0 ? (

                        // Kondisi ketika belum ada ulasan
                        <tr>
                            <td colSpan="6" className="px-6 py-12 text-center text-sm text-[#78838B]">
                                Belum ada ulasan yang tersedia.
                            </td>
                        </tr>
                    ) : (

                        // Menampilkan seluruh data ulasan
                        reviews.map((review) => (
                            <tr key={review.id} className="transition hover:bg-[#FAFAF8]">

                                {/* Nama pengguna */}
                                <td className="px-6 py-4">
                                    <p className="text-sm font-semibold text-[#172B3A]">
                                        {review.user?.name || "Pengguna tidak ditemukan"}
                                    </p>
                                </td>

                                {/* Nama paket wisata */}
                                <td className="px-6 py-4">
                                    <p className="text-sm text-[#172B3A]">
                                        {review.tour_package?.name || "-"}
                                    </p>
                                </td>

                                {/* Rating bintang */}
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-1">
                                        <span className="text-sm font-semibold text-[#172B3A]">
                                            {review.rating}
                                        </span>
                                        <span className="text-sm text-amber-500">
                                            ★
                                        </span>
                                    </div>
                                </td>

                                {/* Komentar pengguna */}
                                <td className="max-w-xs px-6 py-4">
                                    <p className="line-clamp-2 text-sm text-[#78838B]">
                                        {review.comment || "Tidak ada komentar"}
                                    </p>
                                </td>

                                {/* Tanggal ulasan */}
                                <td className="px-6 py-4 text-sm text-[#78838B]">
                                    {formatDate(review.created_at)}
                                </td>

                                {/* Tombol hapus */}
                                <td className="px-6 py-4 text-center">
                                    <button
                                        type="button"
                                        onClick={() => onDelete(review)}
                                        className="rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50"
                                    >
                                        Hapus
                                    </button>
                                </td>

                            </tr>
                        ))
                    )}

                </tbody>
            </table>
        </div>
    );
};

export default ReviewTable;
