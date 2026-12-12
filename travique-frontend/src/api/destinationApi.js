import api from "./axios";

// Mengambil seluruh daftar destinasi
export const getDestinations = async () => {
    const response = await api.get("/destinations");
    return response.data.data;
};

// Menambahkan destinasi baru
export const createDestination = async (formData) => {
    const response = await api.post("/destinations", formData);
    return response.data;
};

// Memperbarui destinasi yang sudah ada
export const updateDestination = async (id, formData) => {
    // Laravel menggunakan method spoofing untuk request FormData
    formData.append("_method", "PUT");

    const response = await api.post(`/destinations/${id}`, formData);
    return response.data;
};

// Menghapus destinasi
export const deleteDestination = async (id) => {
    const response = await api.delete(`/destinations/${id}`);
    return response.data;
};
