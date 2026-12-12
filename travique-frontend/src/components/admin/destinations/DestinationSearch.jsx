// Component untuk menampilkan input pencarian destinasi
const DestinationSearch = ({ search, onSearchChange }) => {
    return (
        <input
            type="text"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Cari destinasi..."
            className="w-full rounded-lg border border-[#DFE3E5] px-4 py-2.5 text-sm outline-none transition focus:border-[#0264D3] sm:max-w-xs"
        />
    );
};

export default DestinationSearch;