
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { PUBLIC_ROUTES, ADMIN_ROUTES } from "../constants/routes";

import ProtectedRoute from "./ProtectedRoute";
import AdminLayout from "../layouts/AdminLayout";

import AdminLogin from "../pages/admin/AdminLogin";
import AdminUsers from "../pages/admin/AdminUsers";
import AdminDashboard from "../pages/admin/AdminDashboard";
import AdminDestinations from "../pages/admin/AdminDestination";
import AdminTourPackages from "../pages/admin/AdminTourPackages";
import AdminReviews from "../pages/admin/AdminReviews";

// Mengarahkan halaman yang belum dibuat ke halaman login
const PlaceholderPage = ({ title }) => {
    return <h1>{title} - Halaman belum dibuat</h1>;
};

const AppRoutes = () => {
    return (
        <BrowserRouter>
            <Routes>
                {/* Halaman publik */}
                <Route
                    path={PUBLIC_ROUTES.HOME}
                    element={<Navigate to={PUBLIC_ROUTES.LOGIN} replace />}
                />

                {/* Halaman login berada di luar AdminLayout */}
                <Route
                    path={PUBLIC_ROUTES.LOGIN}
                    element={<AdminLogin />}
                />

                {/* Halaman yang hanya dapat diakses admin */}
                <Route element={<ProtectedRoute />}>
                    {/* Semua halaman admin menggunakan AdminLayout */}
                    <Route element={<AdminLayout />}>
                        <Route
                            path={ADMIN_ROUTES.DASHBOARD}
                            element={<AdminDashboard />}
                        />

                        <Route
                            path={ADMIN_ROUTES.USERS}
                            element={<AdminUsers />}
                        />

                        <Route
                            path={ADMIN_ROUTES.DESTINATIONS}
                            element={<AdminDestinations />}
                        />

                        <Route
                            path={ADMIN_ROUTES.TOUR_PACKAGES}
                            element={<AdminTourPackages />}
                        />

                        <Route
                            path={ADMIN_ROUTES.REVIEWS}
                            element={<AdminReviews/>}
                        />
                    </Route>
                </Route>

                {/* Halaman jika alamat tidak ditemukan */}
                <Route
                    path="*"
                    element={<PlaceholderPage title="404 - Halaman Tidak Ditemukan" />}
                />
            </Routes>
        </BrowserRouter>
    );
};

export default AppRoutes;
