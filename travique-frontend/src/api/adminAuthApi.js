
import api from "./axios";

// Mengirim data login ke backend Laravel
export const loginAdmin = async (credentials) => {
    const response = await api.post("/auth/login", credentials);
    const result = response.data;

    // Memastikan akun yang login memiliki role admin
    if (result.data?.user?.role !== "admin") {
        throw new Error("Akun ini tidak memiliki akses admin.");
    }

    // Menyimpan token autentikasi admin ke localStorage
    localStorage.setItem("admin_token", result.data.access_token);

    // Mengembalikan informasi admin yang berhasil login
    return result.data.user;
};

// Mengirim request logout ke backend Laravel
export const logoutAdmin = async () => {
    try {
        const response = await api.post("/auth/logout");

        // Mengembalikan response dari backend
        return response.data;
    } finally {
        // Menghapus token lokal meskipun request logout gagal
        localStorage.removeItem("admin_token");
    }
};

// Mengambil profil pengguna yang sedang login
export const getAdminProfile = async () => {
    const response = await api.get("/profile");

    // Mengambil data profil dari response Laravel
    const profile = response.data.data;

    // Memastikan pengguna yang mengakses adalah admin
    if (profile?.role !== "admin") {
        throw new Error("Akun ini tidak memiliki akses admin.");
    }

    // Mengembalikan informasi profil admin
    return profile;
};
