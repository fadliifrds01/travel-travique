// Component modal untuk meminta konfirmasi sebelum menghapus destinasi

const DestinationDeleteModal = ({
    destination,
    deleting,
    onConfirm,
    onClose,
}) => {
    // Jangan tampilkan modal jika belum ada destinasi yang dipilih
    if (!destination) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
            <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">

                {/* Judul dan informasi penghapusan */}
                <h2 className="text-lg font-bold text-[#172B3A]">
                    Hapus Destinasi?
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-[#78838B]">
                    Apakah kamu yakin ingin menghapus destinasi{" "}
                    <span className="font-semibold text-[#172B3A]">
                        {destination.name}
                    </span>
                    ? Tindakan ini tidak dapat dibatalkan.
                </p>

                {/* Tombol konfirmasi dan pembatalan */}
                <div className="mt-6 flex justify-end gap-3">
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={deleting}
                        className="rounded-lg border border-[#DFE3E5] px-5 py-2.5 text-sm font-semibold text-[#172B3A] hover:bg-[#F5F4F0]"
                    >
                        Batal
                    </button>

                    <button
                        type="button"
                        onClick={onConfirm}
                        disabled={deleting}
                        className="rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {deleting ? "Menghapus..." : "Ya, Hapus"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DestinationDeleteModal;