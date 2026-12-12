// Component modal untuk menambahkan dan mengedit destinasi

const DestinationFormModal = ({
    form,
    editingId,
    error,
    saving,
    imagePreview,
    onChange,
    onSubmit,
    onClose,
}) => {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4">
            <div className="my-auto w-full max-w-xl rounded-xl bg-white shadow-xl">

                {/* Header modal */}
                <div className="flex items-center justify-between border-b border-[#E7E5DF] px-6 py-5">
                    <div>
                        <h2 className="text-lg font-bold text-[#172B3A]">
                            {editingId ? "Edit Destinasi" : "Tambah Destinasi"}
                        </h2>

                        <p className="mt-1 text-xs text-[#78838B]">
                            Lengkapi informasi destinasi wisata.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={saving}
                        className="text-xl text-[#78838B] hover:text-[#172B3A] disabled:opacity-50"
                    >
                        ×
                    </button>
                </div>

                {/* Form tambah dan edit */}
                <form onSubmit={onSubmit} className="space-y-5 p-6">

                    {/* Menampilkan pesan error jika validasi gagal */}
                    {error && (
                        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                            {error}
                        </div>
                    )}

                    {/* Input nama destinasi */}
                    <div>
                        <label className="mb-2 block text-sm font-semibold text-[#172B3A]">
                            Nama Destinasi
                        </label>

                        <input
                            type="text"
                            name="name"
                            value={form.name}
                            onChange={onChange}
                            required
                            placeholder="Contoh: Gunung Bromo"
                            className="w-full rounded-lg border border-[#DFE3E5] px-4 py-3 text-sm outline-none focus:border-[#0264D3]"
                        />
                    </div>

                    {/* Input lokasi destinasi */}
                    <div>
                        <label className="mb-2 block text-sm font-semibold text-[#172B3A]">
                            Lokasi
                        </label>

                        <input
                            type="text"
                            name="location"
                            value={form.location}
                            onChange={onChange}
                            required
                            placeholder="Contoh: Probolinggo, Jawa Timur"
                            className="w-full rounded-lg border border-[#DFE3E5] px-4 py-3 text-sm outline-none focus:border-[#0264D3]"
                        />
                    </div>

                    {/* Input deskripsi destinasi */}
                    <div>
                        <label className="mb-2 block text-sm font-semibold text-[#172B3A]">
                            Deskripsi
                        </label>

                        <textarea
                            name="description"
                            value={form.description}
                            onChange={onChange}
                            required
                            rows="4"
                            placeholder="Ceritakan tentang destinasi wisata..."
                            className="w-full resize-none rounded-lg border border-[#DFE3E5] px-4 py-3 text-sm outline-none focus:border-[#0264D3]"
                        />
                    </div>

                    {/* Input gambar destinasi */}
                    <div>
                        <label className="mb-2 block text-sm font-semibold text-[#172B3A]">
                            Gambar Destinasi
                        </label>

                        <input
                            type="file"
                            name="image"
                            accept="image/*"
                            onChange={onChange}
                            className="w-full rounded-lg border border-[#DFE3E5] p-3 text-sm text-[#78838B] file:mr-4 file:rounded-md file:border-0 file:bg-[#F0F3F5] file:px-3 file:py-2 file:text-xs file:font-semibold file:text-[#172B3A]"
                        />

                        {/* Preview gambar yang dipilih */}
                        {imagePreview && (
                            <img
                                src={imagePreview}
                                alt="Preview gambar destinasi"
                                className="mt-3 h-40 w-full rounded-lg object-cover"
                            />
                        )}

                        {/* Informasi ketika sedang mengedit destinasi */}
                        {editingId && (
                            <p className="mt-2 text-xs text-[#78838B]">
                                Kosongkan jika tidak ingin mengganti gambar.
                            </p>
                        )}
                    </div>

                    {/* Tombol aksi form */}
                    <div className="flex justify-end gap-3 border-t border-[#E7E5DF] pt-5">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={saving}
                            className="rounded-lg border border-[#DFE3E5] px-5 py-2.5 text-sm font-semibold text-[#172B3A] hover:bg-[#F5F4F0]"
                        >
                            Batal
                        </button>

                        <button
                            type="submit"
                            disabled={saving}
                            className="rounded-lg bg-[#0264D3] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0055B5] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {saving
                                ? "Menyimpan..."
                                : editingId
                                    ? "Simpan Perubahan"
                                    : "Tambah Destinasi"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default DestinationFormModal;