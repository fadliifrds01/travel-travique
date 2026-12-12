import { NavLink } from "react-router-dom";

// Mengambil alamat halaman admin
import { ADMIN_ROUTES } from "../../constants/routes";

const AdminSidebar = () => {
    // Daftar menu navigasi admin
    const menuGroups = [
        {
            title: "MAIN MENU",
            menus:[
                {
                    name: "Dashboard",
                    path: ADMIN_ROUTES.DASHBOARD,
                },
            ],
        },
        {
            title: "MANAGEMENT",
            menus: [
                {
                    name: "Users",
                    path: ADMIN_ROUTES.USERS,
                },
                {
                    name: "Destinations",
                    path: ADMIN_ROUTES.DESTINATIONS,
                },
                {
                    name: "Tour Packages",
                    path: ADMIN_ROUTES.TOUR_PACKAGES,
                },
                {
                    name: "Reviews",
                    path: ADMIN_ROUTES.REVIEWS,
                },
            ],
        }
    ];

    
    const menus = [
        {
            label: "Dashboard",
            path: ADMIN_ROUTES.DASHBOARD,
        },
        {
            label: "Users",
            path: ADMIN_ROUTES.USERS,
        },
        {
            label: "Destinations",
            path: ADMIN_ROUTES.DESTINATIONS,
        },
        {
            label: "Tour Packages",
            path: ADMIN_ROUTES.TOUR_PACKAGES,
        },
        {
            label: "Reviews",
            path: ADMIN_ROUTES.REVIEWS,
        },
    ];

    return (
        <aside className="fixed inset-y-0 left-0 z-30 flex h-screen w-64 flex-col overflow-y-auto bg-[#FFFFFF] px-5 py-7 text-[#4B5563] border-r border-[#E5E7EB]">

            {/* Identitas brand Travique */}
            <div className="mb-10 px-2">
                <h1 className="text-2xl font-extrabold tracking-tight">
                    travique<span className="text-[#4A9AFF]">.</span>
                </h1>

                <p className="mt-1 text-[10px] font-semibold tracking-[1.5px] text-[#AAB8C2]">
                    ADMINISTRATION
                </p>
            </div>

            {/* Daftar menu navigasi */}
            <nav className="flex flex-col">

                {/* Membuat menu navigasi berdasarkan array menus */}
                {menus.map((menu) => ( 
                    <NavLink
                        key={menu.path}
                        to={menu.path}
                        className={({ isActive }) =>
                            `mb-1 rounded-lg border-b border-[#E5E5E5] px-4 py-3.5 text-sm font-semibold transition-all duration-200 ${
                                isActive
                                    ? "bg-[#171717] text-white"
                                    : "text-[#525252] hover:bg-[#F5F5F5] hover:text-[#171717]"
                            }`
                        }
                    >
                        {menu.label}
                    </NavLink>
                ))}
            </nav>



            {/* Informasi bagian bawah sidebar */}
            <div className="mt-auto border-t border-[#344B5B] px-2 pt-5">
                <p className="text-[11px] text-[#8295A3]">
                    Travique Admin Panel
                </p>
                <p className="mt-1 text-[10px] text-[#8295A3]">
                    © 2026 Travique
                </p>
            </div>

        </aside>
    );
};

export default AdminSidebar;
