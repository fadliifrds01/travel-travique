
import axios from 'axios';

// Membuat instance khusus Axios dengan konfigurasi untuk project Travique
const api = axios.create({
    // Mengambil alamat utama backend Laravel dari file .env
    baseURL: import.meta.env.VITE_API_BASE_URL,

    // Mengatur format data yang dikirim dan diterima oleh server
    headers: {
        // Memberitahu server bahwa frontend mengharapkan response JSON
        'Accept': 'application/json',

        // Memberitahu server bahwa data yang dikirim menggunakan format JSON
        // 'Content-Type': 'application/json'
    }
});

// Menambahkan interceptor sebelum setiap request HTTP dikirim ke backend
api.interceptors.request.use(
    (config) => {
        // Mengambil token admin yang tersimpan di localStorage
        // Nama key harus sama dengan yang digunakan saat menyimpan token
        const token = localStorage.getItem('admin_token');

        // Mengecek apakah token tersedia
        if (token) {
            // Menambahkan token ke header Authorization
            // Format yang digunakan Laravel Sanctum adalah Bearer Token
            config.headers.Authorization = `Bearer ${token}`;
        }

        // Mengembalikan konfigurasi request agar dapat dikirim ke backend
        return config;
    },

    (error) => {
        // Menangani error jika terjadi masalah saat mempersiapkan request
        return Promise.reject(error);
    }
);

// Mengekspor instance Axios agar bisa digunakan oleh file API lainnya
export default api;
