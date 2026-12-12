
const DestinationTable = ({
    destinations,
    loading,
    onEdit,
    onDelete,
    getImageUrl,
}) => {
    return (
        <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-sm">

                {/* Header tabel */}
                <thead className="bg-[#F8F9FA] text-[#78838B]">
                    <tr>
                        <th className="px-5 py-4 font-semibold">
                            Destinasi
                        </th>
                        <th className="px-5 py-4 font-semibold">
                            Lokasi
                        </th>
                        <th className="px-5 py-4 font-semibold">
                            Slug
                        </th>
                        <th className="px-5 py-4 text-center font-semibold">
                            Aksi
                        </th>
                    </tr>
                </thead>

                <tbody className="divide-y divide-[#E7E5DF]">

                    {/* Menampilkan status loading */}
                    {loading ? (
                        <tr>
                            <td
                                colSpan="4"
                                className="px-5 py-10 text-center text-[#78838B]"
                            >
                                Memuat data destinasi...
                            </td>
                        </tr>
                    ) : destinations.length === 0 ? (
                        <tr>
                            <td
                                colSpan="4"
                                className="px-5 py-10 text-center text-[#78838B]"
                            >
                                Tidak ada destinasi ditemukan.
                            </td>
                        </tr>
                    ) : (
                        destinations.map((item) => (
                            <tr
                                key={item.id}
                                className="transition hover:bg-[#FAFBFC]"
                            >

                                {/* Informasi destinasi dan gambar */}
                                <td className="px-5 py-4">
                                    <div className="flex items-center gap-3">

                                        {/* Menampilkan gambar destinasi */}
                                        {item.image ? (
                                            <img
                                                src={getImageUrl(item.image)}
                                                alt={item.name}
                                                className="h-12 w-12 rounded-xl object-cover"
                                            />
                                        ) : (
                                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F0F3F5] text-lg text-[#78838B]">
                                                ◎
                                            </div>
                                        )}

                                        <div>
                                            <p className="font-semibold text-[#172B3A]">
                                                {item.name}
                                            </p>
                                            <p className="text-xs text-[#78838B]">
                                                ID Destinasi: #{item.id}
                                            </p>
                                        </div>
                                    </div>
                                </td>

                                {/* Lokasi destinasi */}
                                <td className="px-5 py-4 text-[#52616B]">
                                    {item.location}
                                </td>

                                {/* Slug destinasi */}
                                <td className="px-5 py-4 text-[#52616B]">
                                    {item.slug}
                                </td>

                                {/* Tombol aksi */}
                                <td className="px-5 py-4">
                                    <div className="flex justify-center gap-2">

                                        <button
                                            type="button"
                                            onClick={() => onEdit(item)}
                                            className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-[#0264D3] transition hover:bg-blue-100"
                                        >
                                            Edit
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => onDelete(item)}
                                            className="rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-100"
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

export default DestinationTable;
