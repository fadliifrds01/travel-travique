
const TourPackageTable = ({
    packages,
    loading,
    onEdit,
    onDelete,
    getImageUrl,
}) => {
    return (
        <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
                <thead className="bg-[#F8F9FA] text-[#78838B]">
                    <tr>
                        <th className="px-5 py-4 font-semibold">Paket Wisata</th>
                        <th className="px-5 py-4 font-semibold">Destinasi</th>
                        <th className="px-5 py-4 font-semibold">Harga</th>
                        <th className="px-5 py-4 font-semibold">Durasi</th>
                        <th className="px-5 py-4 font-semibold">Kuota</th>
                        <th className="px-5 py-4 font-semibold">Status</th>
                        <th className="px-5 py-4 text-center font-semibold">Aksi</th>
                    </tr>
                </thead>

                <tbody className="divide-y divide-[#E7E5DF]">
                    {loading ? (
                        <tr>
                            <td colSpan="7" className="px-5 py-10 text-center text-[#78838B]">
                                Memuat data paket wisata...
                            </td>
                        </tr>
                    ) : packages.length === 0 ? (
                        <tr>
                            <td colSpan="7" className="px-5 py-10 text-center text-[#78838B]">
                                Belum ada paket wisata.
                            </td>
                        </tr>
                    ) : (
                        packages.map((item) => (
                            <tr key={item.id} className="transition hover:bg-[#FAFBFC]">
                                <td className="px-5 py-4">
                                    <div className="flex items-center gap-3">
                                        {/* Menampilkan gambar paket wisata */}
                                        <img
                                            src={getImageUrl(item.image)}
                                            alt={item.name}
                                            className="h-12 w-16 rounded-lg object-cover"
                                        />

                                        <div>
                                            <p className="font-semibold text-[#172B3A]">
                                                {item.name}
                                            </p>
                                            <p className="text-xs text-[#78838B]">
                                                {item.slug}
                                            </p>
                                        </div>
                                    </div>
                                </td>

                                <td className="px-5 py-4 text-[#52616B]">
                                    {item.destination?.name || "-"}
                                </td>

                                <td className="px-5 py-4 font-medium text-[#172B3A]">
                                    {new Intl.NumberFormat("id-ID", {
                                        style: "currency",
                                        currency: "IDR",
                                        maximumFractionDigits: 0,
                                    }).format(Number(item.price))}
                                </td>

                                <td className="px-5 py-4 text-[#52616B]">
                                    {item.duration_days} hari
                                </td>

                                <td className="px-5 py-4 text-[#52616B]">
                                    {item.quota} orang
                                </td>

                                <td className="px-5 py-4">
                                    {/* Menampilkan status aktif atau nonaktif */}
                                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                        item.is_active
                                            ? "bg-green-50 text-green-700"
                                            : "bg-red-50 text-red-600"
                                    }`}>
                                        {item.is_active ? "Aktif" : "Nonaktif"}
                                    </span>
                                </td>

                                <td className="px-5 py-4">
                                    <div className="flex justify-center gap-2">
                                        <button
                                            type="button"
                                            onClick={() => onEdit(item)}
                                            className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-[#0264D3] hover:bg-blue-100"
                                        >
                                            Edit
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => onDelete(item)}
                                            className="rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-100"
                                        >
                                            Hapus
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default TourPackageTable;
