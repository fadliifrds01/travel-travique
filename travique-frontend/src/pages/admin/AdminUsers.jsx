
import { useEffect, useState } from "react";

// Mengambil fungsi API untuk mendapatkan daftar pengguna
import { getUsers } from "../../api/userApi";

// Mengambil component khusus manajemen pengguna
import UserSearch from "../../components/admin/users/UserSearch";
import UserTable from "../../components/admin/users/UserTable";

const AdminUsers = () => {
    // Menyimpan seluruh data pengguna dari backend
    const [users, setUsers] = useState([]);

    // Menyimpan kata kunci pencarian
    const [search, setSearch] = useState("");

    // Menyimpan filter role yang dipilih
    const [roleFilter, setRoleFilter] = useState("all");

    // Mengatur status loading ketika mengambil data
    const [loading, setLoading] = useState(true);

    // Menyimpan pesan error jika pengambilan data gagal
    const [error, setError] = useState("");

    // Mengambil data pengguna ketika halaman pertama kali dibuka
    useEffect(() => {
        let ignore = false;

        const loadUsers = async () => {
            try {
                // Mengambil seluruh pengguna melalui API
                const data = await getUsers();

                // Memperbarui state jika component masih aktif
                if (!ignore) {
                    setUsers(data);
                }
            } catch (error) {
                console.error("Gagal mengambil pengguna:", error);

                if (!ignore) {
                    setError(
                        error.response?.data?.message ||
                        "Gagal mengambil data pengguna."
                    );
                }
            } finally {
                // Menghentikan loading setelah request selesai
                if (!ignore) {
                    setLoading(false);
                }
            }
        };

        loadUsers();

        // Mencegah perubahan state setelah component dilepas
        return () => {
            ignore = true;
        };
    }, []);

    // Menghitung jumlah pengguna berdasarkan role
    const totalAdmins = users.filter(
        (user) => user.role === "admin"
    ).length;

    const totalUsers = users.filter(
        (user) => user.role === "user"
    ).length;

    // Menyaring data berdasarkan nama, username, email, dan role
    const filteredUsers = users.filter((user) => {
        const keyword = search.toLowerCase();

        const matchesSearch =
            user.name?.toLowerCase().includes(keyword) ||
            user.username?.toLowerCase().includes(keyword) ||
            user.email?.toLowerCase().includes(keyword);

        const matchesRole =
            roleFilter === "all" || user.role === roleFilter;

        return matchesSearch && matchesRole;
    });

    return (
        <div className="space-y-8">

            {/* Heading halaman */}
            <section>
                <p className="mb-2 text-xs font-semibold tracking-wider text-[#525252]">
                    MANAGEMENT
                </p>

                <h1 className="text-2xl font-bold tracking-tight text-[#172B3A]">
                    Users
                </h1>

                <p className="mt-2 text-sm text-[#78838B]">
                    Lihat dan pantau seluruh pengguna yang terdaftar di Travique.
                </p>
            </section>

            {/* Menampilkan pesan error jika pengambilan data gagal */}
            {error && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                    {error}
                </div>
            )}

            {/* Statistik jumlah pengguna */}
            <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">

                {/* Total seluruh pengguna */}
                <div className="rounded-xl border border-[#E7E5DF] bg-white p-5">
                    <p className="text-sm font-medium text-[#78838B]">
                        Total Pengguna
                    </p>

                    <p className="mt-3 text-3xl font-bold text-[#172B3A]">
                        {loading ? "-" : users.length}
                    </p>

                    <p className="mt-1 text-xs text-[#78838B]">
                        Seluruh akun terdaftar
                    </p>
                </div>

                {/* Total administrator */}
                <div className="rounded-xl border border-[#E7E5DF] bg-white p-5">
                    <p className="text-sm font-medium text-[#78838B]">
                        Administrator
                    </p>

                    <p className="mt-3 text-3xl font-bold text-[#172B3A]">
                        {loading ? "-" : totalAdmins}
                    </p>

                    <p className="mt-1 text-xs text-[#78838B]">
                        Pengguna dengan akses admin
                    </p>
                </div>

                {/* Total pengguna biasa */}
                <div className="rounded-xl border border-[#E7E5DF] bg-white p-5">
                    <p className="text-sm font-medium text-[#78838B]">
                        Pengguna
                    </p>

                    <p className="mt-3 text-3xl font-bold text-[#172B3A]">
                        {loading ? "-" : totalUsers}
                    </p>

                    <p className="mt-1 text-xs text-[#78838B]">
                        Akun pengguna Travique
                    </p>
                </div>
            </section>

            {/* Area daftar pengguna dan pencarian */}
            <section className="overflow-hidden rounded-xl border border-[#E7E5DF] bg-white">

                {/* Header tabel dan component pencarian */}
                <div className="flex flex-col justify-between gap-4 border-b border-[#E7E5DF] p-5 sm:flex-row sm:items-center">
                    <div>
                        <h2 className="font-bold text-[#172B3A]">
                            Daftar Pengguna
                        </h2>

                        <p className="mt-1 text-xs text-[#78838B]">
                            Total {users.length} pengguna
                        </p>
                    </div>

                    <UserSearch
                        search={search}
                        onSearchChange={setSearch}
                        roleFilter={roleFilter}
                        onRoleChange={setRoleFilter}
                    />
                </div>

                {/* Component tabel untuk menampilkan data pengguna */}
                <UserTable
                    users={filteredUsers}
                    loading={loading}
                />
            </section>
        </div>
    );
};

export default AdminUsers;
