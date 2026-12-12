
import { useState } from "react";
import { useNavigate } from "react-router-dom";

// Mengambil fungsi login dari API admin
import { loginAdmin } from "../../api/adminAuthApi";

// Mengambil alamat halaman dashboard
import { ADMIN_ROUTES } from "../../constants/routes";

// Mengambil komponen tombol yang bisa digunakan kembali
import Button from "../../components/common/Button";

const AdminLogin = () => {
    const [login, setLogin] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const navigate = useNavigate();

    // Menangani proses login admin
    const handleSubmit = async (event) => {
        event.preventDefault();

        // Memastikan input username/email tidak kosong
        if (!login.trim()) {
            setErrorMessage("Email atau username wajib diisi.");
            return;
        }

        setErrorMessage("");
        setIsLoading(true);

        try {
            await loginAdmin({
                login: login.trim(),
                password,
            });

            // Mengarahkan admin ke dashboard setelah login berhasil
            navigate(ADMIN_ROUTES.DASHBOARD, { replace: true });

        } catch (error) {
            const validationError = error.response?.data?.errors;

            // Mengambil pesan error dari backend
            const message =
                validationError?.login?.[0] ||
                validationError?.password?.[0] ||
                error.response?.data?.message ||
                error.message ||
                "Login gagal. Silakan coba kembali.";

            setErrorMessage(message);

        } finally {
            setIsLoading(false);
        }
    };

    return (
        <main className="flex min-h-screen items-center justify-center bg-[#F5F4F0] px-5 py-12 font-sans text-[#172B3A]">
            <section className="w-full max-w-[430px]">

                {/* Identitas brand Travique */}
                <div className="mb-7 flex items-center justify-between gap-4 px-1">
                    <h2 className="text-[26px] font-extrabold tracking-[-1.4px]">
                        travique<span className="text-[#0264D3]">.</span>
                    </h2>

                    <span className="text-[10px] font-bold tracking-[1.5px] text-[#78838B]">
                        ADMINISTRATION PORTAL
                    </span>
                </div>

                {/* Kartu login */}
                <div className="rounded-xl border border-[#E7E5DF] bg-white p-7 shadow-[0_8px_30px_rgba(23,43,58,0.04)] sm:p-10">

                    {/* Heading */}
                    <div className="mb-8">
                        <p className="mb-3 text-[10px] font-bold tracking-[1.8px] text-[#0264D3]">
                            WELCOME BACK
                        </p>

                        <h1 className="mb-3 text-[30px] font-bold leading-tight tracking-[-1.3px] text-[#172B3A]">
                            Masuk kembali.
                        </h1>

                        <p className="text-[13px] leading-6 text-[#78838B]">
                            Kelola destinasi dan perjalanan Travique
                            melalui halaman administrasi.
                        </p>
                    </div>

                    {/* Form login */}
                    <form onSubmit={handleSubmit} className="flex flex-col gap-5">

                        {/* Input username atau email */}
                        <div className="flex flex-col gap-2">
                            <label
                                htmlFor="login"
                                className="text-xs font-semibold text-[#344653]"
                            >
                                Email atau username
                            </label>

                            <input
                                id="login"
                                type="text"
                                placeholder="Masukkan email atau username"
                                value={login}
                                onChange={(event) => setLogin(event.target.value)}
                                autoComplete="username"
                                required
                                className="h-12 w-full rounded-md border border-[#DFE3E5] bg-white px-4 text-[13px] text-[#172B3A] outline-none transition-colors placeholder:text-[#A2ABB1] hover:border-[#B9C4CC] focus:border-[#0264D3] focus:ring-2 focus:ring-[#0264D3]/10"
                            />
                        </div>

                        {/* Input password */}
                        <div className="flex flex-col gap-2">
                            <label
                                htmlFor="password"
                                className="text-xs font-semibold text-[#344653]"
                            >
                                Password
                            </label>

                            <div className="relative">
                                <input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Masukkan password"
                                    value={password}
                                    onChange={(event) => setPassword(event.target.value)}
                                    autoComplete="current-password"
                                    required
                                    className="h-12 w-full rounded-md border border-[#DFE3E5] bg-white px-4 pr-24 text-[13px] text-[#172B3A] outline-none transition-colors placeholder:text-[#A2ABB1] hover:border-[#B9C4CC] focus:border-[#0264D3] focus:ring-2 focus:ring-[#0264D3]/10"
                                />

                                {/* Tombol tampilkan password */}
                                <button
                                    type="button"
                                    aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"}
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded px-2 py-1 text-[11px] font-semibold text-[#78838B] transition-colors hover:text-[#0264D3] focus-visible:outline-2 focus-visible:outline-[#0264D3]"
                                >
                                    {showPassword ? "Sembunyikan" : "Lihat"}
                                </button>
                            </div>
                        </div>

                        {/* Pesan error */}
                        {errorMessage && (
                            <div
                                role="alert"
                                className="rounded-md border border-[#F0D1CE] bg-[#FFF8F7] px-4 py-3 text-xs leading-5 text-[#B5473D]"
                            >
                                {errorMessage}
                            </div>
                        )}

                        {/* Tombol login menggunakan komponen Button */}
                        <Button
                            type="submit"
                            variant="primary"
                            disabled={isLoading}
                            className="mt-1 h-12 w-full"
                        >
                            {isLoading ? "Memproses..." : "Masuk ke Dashboard"}
                        </Button>
                    </form>

                    {/* Informasi akses */}
                    <p className="mt-6 text-center text-[11px] leading-5 text-[#8A949B]">
                        Akses terbatas untuk administrator Travique.
                    </p>
                </div>

                {/* Footer */}
                <footer className="mt-7 text-center text-[11px] text-[#9AA3A9]">
                    © 2026 Travique. All rights reserved.
                </footer>

            </section>
        </main>
    );
};

export default AdminLogin;
