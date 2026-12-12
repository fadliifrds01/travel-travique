
const ReviewDeleteModal = ({
    review,
    deleting,
    onConfirm,
    onClose,
}) => {

    // Modal tidak ditampilkan jika belum ada ulasan yang dipilih
    if (!review) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">

            <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">

                {/* Judul modal */}
                <h2 className="text-lg font-bold text-[#172B3A]">
                    Hapus Ulasan?
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-[#78838B]">
                    Apakah kamu yakin ingin menghapus ulasan dari{" "}
                    <span className="font-semibold text-[#172B3A]">
                        {review.user?.name || "pengguna ini"}
                    </span>
                    ? Tindakan ini tidak dapat dibatalkan.
                </p>

                {/* Informasi ulasan */}
                <div className="mt-4 rounded-lg bg-[#FAFAF8] p-4">
                    <p className="text-sm font-semibold text-[#172B3A]">
                        {review.tour_package?.name || "Paket wisata"}
                    </p>

                    <p className="mt-2 text-sm text-[#78838B]">
                        Rating: {review.rating}/5
                    </p>

                    <p className="mt-2 text-sm text-[#78838B]">
                        {review.comment || "Tidak ada komentar"}
                    </p>
                </div>

                {/* Tombol aksi */}
                <div className="mt-6 flex justify-end gap-3">
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={deleting}
                        className="rounded-lg border border-[#E7E5DF] px-4 py-2.5 text-sm font-semibold text-[#78838B] transition hover:bg-[#FAFAF8] disabled:opacity-50"
                    >
                        Batal
                    </button>

                    <button
                        type="button"
                        onClick={onConfirm}
                        disabled={deleting}
                        className="rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {deleting ? "Menghapus..." : "Ya, Hapus"}
                    </button>
                </div>

            </div>
        </div>
    );
};

export default ReviewDeleteModal;
