const StatCard = ({ title, value, description }) => {
    return (
        <div className="rounded-xl border border-[#E7E5DF] bg-white p-5">
            {/* Judul statistik */}
            <p className="text-sm font-medium text-[#78838B]">
                {title}
            </p>

            {/* Nilai statistik */}
            <h2 className="mt-4 text-3xl font-bold text-[#172B3A]">
                {value}
            </h2>

            {/* Keterangan statistik */}
            <p className="mt-2 text-xs text-[#9AA3A9]">
                {description}
            </p>
        </div>
    );
};

export default StatCard;
