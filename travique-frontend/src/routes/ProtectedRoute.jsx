
import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";

// Mengambil fungsi untuk memeriksa profil admin
import { getAdminProfile } from "../api/adminAuthApi";

// Mengambil konfigurasi autentikasi admin
import { ADMIN_TOKEN_KEY, ADMIN_ROLE } from "../constants/admin";

// Mengambil alamat halaman login
import { PUBLIC_ROUTES } from "../constants/routes";

const ProtectedRoute = () => {
    // Menyimpan status apakah proses pemeriksaan autentikasi sedang berlangsung
    const [isChecking, setIsChecking] = useState(true);

    // Menyimpan status apakah pengguna memiliki akses admin
    const [isAuthorized, setIsAuthorized] = useState(false);

    useEffect(() => {
        // Membuat fungsi untuk memeriksa autentikasi pengguna
        const checkAdmin = async () => {
            // Mengambil token admin dari localStorage
            const token = localStorage.getItem(ADMIN_TOKEN_KEY);

            // Jika token tidak tersedia, pengguna belum login
            if (!token) {
                setIsAuthorized(false);
                setIsChecking(false);
                return;
            }

            try {
                // Meminta data profil pengguna ke backend Laravel
                const profile = await getAdminProfile();

                // Memastikan role pengguna adalah admin
                if (profile.role === ADMIN_ROLE) {
                    setIsAuthorized(true);
                } else {
                    // Menghapus token jika pengguna bukan admin
                    localStorage.removeItem(ADMIN_TOKEN_KEY);
                    setIsAuthorized(false);
                }
            } catch {
                // Menghapus token jika pemeriksaan autentikasi gagal
                localStorage.removeItem(ADMIN_TOKEN_KEY);
                setIsAuthorized(false);
            } finally {
                // Menandakan bahwa pemeriksaan autentikasi telah selesai
                setIsChecking(false);
            }
        };

        // Menjalankan pemeriksaan autentikasi
        checkAdmin();
    }, []);

    // Menampilkan pesan selama proses pemeriksaan berlangsung
    if (isChecking) {
        return <p>Memeriksa akses admin...</p>;
    }

    // Jika tidak memiliki akses, arahkan pengguna ke halaman login
    if (!isAuthorized) {
        return <Navigate to={PUBLIC_ROUTES.LOGIN} replace />;
    }

    // Jika memiliki akses, tampilkan halaman yang dilindungi
    return <Outlet />;
};

export default ProtectedRoute;
