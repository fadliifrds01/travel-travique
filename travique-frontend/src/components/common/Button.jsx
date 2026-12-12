const Button = ({
    children,
    type = "button",
    variant = "primary", // button otmatis warna biru jika tidak memilih variant
    disabled = false,
    onClick,
    className = "",
}) => {
    // Style dasar yang digunakan semua jenis tombol
    const baseStyle =
        "inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm font-medium transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50";

    // Variasi warna tombol
    const variants = {
        primary: "bg-zinc-900 text-white hover:bg-zinc-800",
        secondary: "border border-gray-300 bg-white text-gray-700 hover:text-white hover:bg-[#171717]",
        danger: "bg-red-600 text-white hover:bg-red-700",
    };

    return (
        <button
            type={type}
            disabled={disabled}
            onClick={onClick}
            className={`${baseStyle} ${variants[variant]} ${className}`}
        >
            {children}
        </button>
    );
};

export default Button;
