
const TourPackageFormModal = ({
    form,
    destinations,
    editingId,
    error,
    saving,
    imagePreview,
    onChange,
    onSubmit,
    onClose,
}) => {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
                {/* Judul modal menyesuaikan proses tambah atau edit */}
                <div className="mb-6 flex items-center justify-between">
                    <h2 className="text-xl font-bold text-[#172B3A]">
                        {editingId ? "Edit Paket Wisata" : "Tambah Paket Wisata"}
                    </h2>

                    <button
                        type="button"
                        onClick={onClose}
                        className="text-xl text-[#78838B] hover:text-[#172B3A]"
                    >
                        &times;
                    </button>
                </div>

                <form onSubmit={onSubmit} className="space-y-4">
                    {/* Pilihan destinasi induk paket wisata */}
                    <div>
                        <label className="mb-2 block text-sm font-medium text-[#172B3A]">
                            Destinasi
                        </label>

                        <select
                            name="destination_id"
                            value={form.destination_id}
                            onChange={onChange}
                            required
                            className="w-full rounded-lg border border-[#E7E5DF] px-4 py-3 text-sm outline-none focus:border-[#0264D3]"
                        >
                            <option value="">Pilih destinasi</option>

                            {destinations.map((destination) => (
                                <option key={destination.id} value={destination.id}>
                                    {destination.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Nama paket wisata */}
                    <div>
                        <label className="mb-2 block text-sm font-medium text-[#172B3A]">
                            Nama Paket
                        </label>

                        <input
                            type="text"
                            name="name"
                            value={form.name}
                            onChange={onChange}
                            required
                            maxLength={150}
                            placeholder="Contoh: Paket Wisata Bromo 3 Hari"
                            className="w-full rounded-lg border border-[#E7E5DF] px-4 py-3 text-sm outline-none focus:border-[#0264D3]"
                        />
                    </div>

                    {/* Deskripsi paket wisata */}
                    <div>
                        <label className="mb-2 block text-sm font-medium text-[#172B3A]">
                            Deskripsi
                        </label>

                        <textarea
                            name="description"
                            value={form.description}
                            onChange={onChange}
                            required
                            rows={4}
                            placeholder="Masukkan deskripsi paket wisata..."
                            className="w-full rounded-lg border border-[#E7E5DF] px-4 py-3 text-sm outline-none focus:border-[#0264D3]"
                        />
                    </div>

                    {/* Harga, durasi, dan kuota */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <div>
                            <label className="mb-2 block text-sm font-medium text-[#172B3A]">
                                Harga (Rp)
                            </label>

                            <input
                                type="number"
                                name="price"
                                value={form.price}
                                onChange={onChange}
                                required
                                min="0"
                                className="w-full rounded-lg border border-[#E7E5DF] px-4 py-3 text-sm outline-none focus:border-[#0264D3]"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-[#172B3A]">
                                Durasi (Hari)
                            </label>

                            <input
                                type="number"
                                name="duration_days"
                                value={form.duration_days}
                                onChange={onChange}
                                required
                                min="1"
                                className="w-full rounded-lg border border-[#E7E5DF] px-4 py-3 text-sm outline-none focus:border-[#0264D3]"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-[#172B3A]">
                                Kuota (Orang)
                            </label>

                            <input
                                type="number"
                                name="quota"
                                value={form.quota}
                                onChange={onChange}
                                required
                                min="1"
                                className="w-full rounded-lg border border-[#E7E5DF] px-4 py-3 text-sm outline-none focus:border-[#0264D3]"
                            />
                        </div>
                    </div>

                    {/* Status aktif paket wisata */}
                    <div>
                        <label className="mb-2 block text-sm font-medium text-[#172B3A]">
                            Status Paket
                        </label>

                        <select
                            name="is_active"
                            value={String(form.is_active)}
                            onChange={onChange}
                            className="w-full rounded-lg border border-[#E7E5DF] px-4 py-3 text-sm outline-none focus:border-[#0264D3]"
                        >
                            <option value="1">Aktif</option>
                            <option value="0">Nonaktif</option>
                        </select>
                    </div>

                    {/* Input gambar paket wisata */}
                    <div>
                        <label className="mb-2 block text-sm font-medium text-[#172B3A]">
                            Gambar Paket
                        </label>

                        <input
                            type="file"
                            name="image"
                            accept="image/jpeg,image/png,image/webp"
                            onChange={onChange}
                            className="w-full rounded-lg border border-[#E7E5DF] p-3 text-sm"
                        />

                        <p className="mt-1 text-xs text-[#78838B]">
                            Format JPG, JPEG, PNG, WEBP. Maksimal 2 MB.
                        </p>

                        {/* Menampilkan preview gambar yang dipilih */}
                        {imagePreview && (
                            <img
                                src={imagePreview}
                                alt="Preview paket wisata"
                                className="mt-3 h-40 w-full rounded-lg object-cover"
                            />
                        )}
                    </div>

                    {/* Menampilkan pesan kesalahan validasi */}
                    {error && (
                        <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
                            {error}
                        </div>
                    )}

                    {/* Tombol aksi modal */}
                    <div className="flex justify-end gap-3 border-t border-[#E7E5DF] pt-5">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={saving}
                            className="rounded-lg border border-[#E7E5DF] px-5 py-2.5 text-sm font-semibold text-[#52616B] hover:bg-gray-50 disabled:opacity-50"
                        >
                            Batal
                        </button>

                        <button
                            type="submit"
                            disabled={saving}
                            className="rounded-lg bg-[#0264D3] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0055B5] disabled:opacity-50"
                        >
                            {saving ? "Menyimpan..." : "Simpan"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default TourPackageFormModal;
