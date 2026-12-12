const ReviewSearch = ({ search, onSearchChange }) => {
    return (
        <div className="w-full sm:w-72">
            <input
                type="text"
                value={search}
                onChange={(event) => onSearchChange(event.target.value)}
                placeholder="Cari ulasan..."
                className="w-full rounded-lg border border-[#E7E5DF] px-4 py-2.5 text-sm outline-none transition focus:border-[#0264D3] focus:ring-2 focus:ring-[#0264D3]/10"
            />
        </div>
    );
};

export default ReviewSearch;
