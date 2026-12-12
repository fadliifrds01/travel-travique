
import { useNavigate } from "react-router-dom";

// Mengambil fungsi logout admin
import { logoutAdmin } from "../../api/adminAuthApi";

// Mengambil alamat halaman login
import { PUBLIC_ROUTES } from "../../constants/routes";

// Mengambil komponen tombol reusable
import Button from "../common/Button";

const AdminHeader = () => {
    const navigate = useNavigate();

    // Menangani proses logout admin
    const handleLogout = async () => {
        try {
            // Menghapus token autentikasi melalui backend
            await logoutAdmin();

            // Mengarahkan admin kembali ke halaman login
            navigate(PUBLIC_ROUTES.LOGIN, { replace: true });

        } catch (error) {
            // Menampilkan error jika proses logout gagal
            console.error("Logout gagal:", error);
        }
    };

    return (
        <header className="flex h-[76px] items-center justify-between bg-white px-8 shadow-sm">

            {/* Judul bagian administrasi */}
            <div>
                <p className="text-sm font-semibold text-[#172B3A]">
                    Administration
                </p>

                <p className="mt-1 text-xs text-[#8A949B]">
                    Manage your Travique platform
                </p>
            </div>

            {/* Informasi admin dan tombol logout */}
            <div className="flex items-center gap-4">

                {/* Informasi akun administrator sementara */}
                <div className="hidden text-right sm:block">
                    <p className="text-sm font-semibold text-[#172B3A]">
                        Administrator
                    </p>

                    <p className="text-[11px] text-[#8A949B]">
                        Admin Account
                    </p>
                </div>

                {/* Tombol untuk keluar dari akun admin */}
                <Button
                    variant="secondary"
                    onClick={handleLogout}
                    className="px-4 py-2"
                >
                    Logout
                </Button>

            </div>
        </header>
    );
};

export default AdminHeader;
