
 // Menyimpan alamat halaman yang dapat diakses pengguna
export const PUBLIC_ROUTES = {
    HOME: "/",
    LOGIN: "/login",
};

// Menyimpan alamat halaman khusus admin
export const ADMIN_ROUTES = {
    DASHBOARD: "/admin/dashboard",

    USERS: "/admin/users",

    // Halaman pengelolaan destinasi wisata
    DESTINATIONS: "/admin/destinations",
    DESTINATION_CREATE: "/admin/destinations/create",
    DESTINATION_EDIT: "/admin/destinations/edit/:id",

    // Halaman pengelolaan paket wisata
    TOUR_PACKAGES: "/admin/tour-packages",
    TOUR_PACKAGE_CREATE: "/admin/tour-packages/create",
    TOUR_PACKAGE_EDIT: "/admin/tour-packages/edit/:id",

    // Halaman pengelolaan ulasan
    REVIEWS: "/admin/reviews",
};