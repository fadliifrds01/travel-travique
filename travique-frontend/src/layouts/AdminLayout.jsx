import { Outlet } from "react-router-dom";
import AdminSidebar from "../components/admin/AdminSidebar";
import AdminHeader from "../components/admin/AdminHeader";

const AdminLayout = () => {
    return (
        <div className="flex min-h-screen bg-[#F0F3FA]">
            {/* Navigasi utama di sebelah kiri*/}
            <AdminSidebar/>

            <div className="flex min-w-0 flex-1 flex-col md:pl-64">
                <AdminHeader/>

                <main className="flex-1 p-6 md:p-8">
                    <Outlet />
                </main>
            </div>
            
        </div>
    );
};

export default AdminLayout;