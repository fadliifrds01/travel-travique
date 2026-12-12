import api from "./axios";

// Mengambil seluruh daftar paket wisata
export const getTourPackages = async () => {
    const response = await api.get("/tour-packages");
    return response.data.data;
};

// Menambahkan paket wisata baru
export const createTourPackage = async (formData) => {
    const response = await api.post("/tour-packages", formData);
    return response.data;
};

// Memperbarui paket wisata yang sudah ada
export const updateTourPackage = async (id, formData) => {
    // Menggunakan method spoofing agar Laravel dapat memproses FormData sebagai PUT
    formData.append("_method", "PUT");

    const response = await api.post(`/tour-packages/${id}`, formData);
    return response.data;
};

// Menghapus paket wisata
export const deleteTourPackage = async (id) => {
    const response = await api.delete(`/tour-packages/${id}`);
    return response.data;
};
