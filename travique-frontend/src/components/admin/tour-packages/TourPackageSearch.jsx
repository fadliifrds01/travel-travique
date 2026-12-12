
const TourPackageSearch = ({ search, onSearchChange }) => {
    return (
        <div className="w-full sm:w-72">
            {/* Input untuk mencari paket wisata berdasarkan nama */}
            <input
                type="text"
                value={search}
                onChange={(event) => onSearchChange(event.target.value)}
                placeholder="Cari paket wisata..."
                className="w-full rounded-lg border border-[#E7E5DF] px-4 py-2.5 text-sm outline-none transition focus:border-[#0264D3]"
            />
        </div>
    );
};

export default TourPackageSearch;
