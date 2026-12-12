import api from "./axios";

// Mengambil data statistik Dashboard Admin dari Laravel
export const getDashboardStats = async () => {
    const response = await api.get("/dashboard");

    // Mengembalikan data statistik dari response API
    return response.data.data;
};