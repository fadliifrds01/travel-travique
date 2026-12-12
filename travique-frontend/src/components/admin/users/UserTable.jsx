const UserTable = ({ users, loading }) => {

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

            {loading ? (
                // Tampilan ketika data pengguna sedang dimuat
                <div className="flex items-center justify-center gap-3 px-5 py-16">
                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-[#0264D3] border-t-transparent"></div>

                    <p className="text-sm text-[#78838B]">
                        Memuat data pengguna...
                    </p>
                </div>
            ) : users.length === 0 ? (
                // Tampilan ketika tidak ada pengguna yang ditemukan
                <div className="px-5 py-16 text-center">
                    <p className="font-semibold text-[#172B3A]">
                        Pengguna Tidak Ditemukan
                    </p>

                    <p className="mt-2 text-sm text-[#78838B]">
                        Tidak ada pengguna yang sesuai dengan pencarian.
                    </p>
                </div>
            ) : (
                <table className="w-full min-w-[750px] text-left">

                    {/* Header tabel */}
                    <thead className="bg-[#F8F9FB]">
                        <tr className="text-xs font-semibold uppercase tracking-wider text-[#78838B]">
                            <th className="px-5 py-4">Pengguna</th>
                            <th className="px-5 py-4">Username</th>
                            <th className="px-5 py-4">Email</th>
                            <th className="px-5 py-4">Role</th>
                            <th className="px-5 py-4">Bergabung</th>
                        </tr>
                    </thead>

                    {/* Isi tabel pengguna */}
                    <tbody className="divide-y divide-[#E7E5DF]">
                        {users.map((user) => (
                            <tr
                                key={user.id}
                                className="transition hover:bg-[#F8FAFC]"
                            >
                                {/* Nama dan avatar pengguna */}
                                <td className="px-5 py-4">
                                    <div className="flex items-center gap-3">

                                        {/* Avatar menggunakan inisial nama */}
                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-sm font-bold text-[#0264D3]">
                                            {user.name?.charAt(0).toUpperCase() || "?"}
                                        </div>

                                        <div>
                                            <p className="text-sm font-semibold text-[#172B3A]">
                                                {user.name}
                                            </p>

                                            <p className="text-xs text-[#9AA3AA]">
                                                ID: #{user.id}
                                            </p>
                                        </div>
                                    </div>
                                </td>

                                {/* Username pengguna */}
                                <td className="px-5 py-4 text-sm text-[#59666F]">
                                    {user.username || "-"}
                                </td>

                                {/* Email pengguna */}
                                <td className="px-5 py-4 text-sm text-[#59666F]">
                                    {user.email}
                                </td>

                                {/* Role pengguna */}
                                <td className="px-5 py-4">
                                    <span
                                        className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                                            user.role === "admin"
                                                ? "bg-blue-50 text-[#0264D3]"
                                                : "bg-emerald-50 text-emerald-700"
                                        }`}
                                    >
                                        {user.role === "admin" ? "Admin" : "User"}
                                    </span>
                                </td>

                                {/* Tanggal pendaftaran pengguna */}
                                <td className="px-5 py-4 text-sm text-[#59666F]">
                                    {formatDate(user.created_at)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default UserTable;
