import api from "./axios";

// Mengambil seluruh ulasan dari backend
export const getReviews = async () => {
    const response = await api.get("/reviews");
    return response.data.data;
};

// Menghapus ulasan berdasarkan ID
export const deleteReview = async (id) => {
    const response = await api.delete(`/reviews/${id}`);
    return response.data;
};
