
const UserSearch = ({
    search,
    onSearchChange,
    roleFilter,
    onRoleChange,
}) => {
    return (
        <div className="flex flex-col gap-3 sm:flex-row">

            {/* Input pencarian pengguna */}
            <div className="relative w-full sm:w-72">

                {/* Ikon pencarian */}
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9AA3AA]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                >
                    <circle cx="11" cy="11" r="7" />
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m20 20-4-4"
                    />
                </svg>

                <input
                    type="text"
                    placeholder="Cari nama, username, atau email..."
                    value={search}
                    onChange={(event) => onSearchChange(event.target.value)}
                    className="w-full rounded-lg border border-[#E7E5DF] bg-white py-2.5 pl-10 pr-4 text-sm text-[#172B3A] outline-none transition placeholder:text-[#A0A8AE] focus:border-[#0264D3] focus:ring-2 focus:ring-blue-100"
                />
            </div>

            {/* Filter berdasarkan role pengguna */}
            <select
                value={roleFilter}
                onChange={(event) => onRoleChange(event.target.value)}
                className="rounded-lg border border-[#E7E5DF] bg-white px-4 py-2.5 text-sm text-[#59666F] outline-none transition focus:border-[#0264D3] focus:ring-2 focus:ring-blue-100"
            >
                <option value="all">Semua Role</option>
                <option value="admin">Admin</option>
                <option value="user">User</option>
            </select>
        </div>
    );
};

export default UserSearch;
