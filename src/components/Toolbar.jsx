const Toolbar = ({ filteredCount, sort, setSort, limit, setLimit, setPage }) => (
  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
    <p className="text-sm text-gray-500">
      Showing <span className="font-medium text-gray-900">{filteredCount}</span> products
    </p>
    <div className="flex items-center gap-3">
      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        className="bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gray-200 outline-none"
      >
        <option value="default">Sort by: Featured</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
        <option value="rating">Top Rated</option>
      </select>
      <select
        value={limit}
        onChange={(e) => { setLimit(Number(e.target.value)); setPage(1); }}
        className="bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gray-200 outline-none"
      >
        <option value={8}>8 / page</option>
        <option value={12}>12 / page</option>
        <option value={24}>24 / page</option>
      </select>
    </div>
  </div>
);

export default Toolbar;
