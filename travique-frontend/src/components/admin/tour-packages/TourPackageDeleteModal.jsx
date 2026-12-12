
const TourPackageDeleteModal = ({
    packageItem,
    deleting,
    onConfirm,
    onClose,
}) => {
    // Modal tidak ditampilkan jika belum ada paket yang dipilih
    if (!packageItem) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
                <h2 className="text-lg font-bold text-[#172B3A]">
                    Hapus Paket Wisata?
                </h2>

                <p className="mt-3 text-sm leading-6 text-[#78838B]">
                    Apakah kamu yakin ingin menghapus paket
                    {" "}
                    <span className="font-semibold text-[#172B3A]">
                        {packageItem.name}
                    </span>
                    ? Tindakan ini tidak dapat dibatalkan.
                </p>

                {/* Tombol konfirmasi dan pembatalan */}
                <div className="mt-6 flex justify-end gap-3">
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={deleting}
                        className="rounded-lg border border-[#E7E5DF] px-4 py-2.5 text-sm font-semibold text-[#52616B] hover:bg-gray-50"
                    >
                        Batal
                    </button>

                    <button
                        type="button"
                        onClick={onConfirm}
                        disabled={deleting}
                        className="rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50"
                    >
                        {deleting ? "Menghapus..." : "Ya, Hapus"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TourPackageDeleteModal;
