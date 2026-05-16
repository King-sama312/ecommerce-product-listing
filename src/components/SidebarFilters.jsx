const SidebarFilters = ({
  categories,
  brands,
  selectedCategory,
  setSelectedCategory,
  selectedBrand,
  setSelectedBrand,
  priceRange,
  setPriceRange,
  setPage,
}) => (
  <aside className="hidden lg:block w-64 shrink-0 space-y-8">
    <div>
      <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-4">Categories</h3>
      <div className="space-y-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => { setSelectedCategory(cat); setPage(1); }}
            className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
              selectedCategory === cat ? 'bg-gray-900 text-white' : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>

    <div>
      <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-4">Brands</h3>
      <div className="space-y-2">
        {brands.map((b) => (
          <button
            key={b}
            onClick={() => { setSelectedBrand(b); setPage(1); }}
            className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
              selectedBrand === b ? 'bg-gray-900 text-white' : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            {b}
          </button>
        ))}
      </div>
    </div>

    <div>
      <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-4">Max Price</h3>
      <input
        type="range"
        min={0}
        max={2000}
        step={50}
        value={priceRange}
        onChange={(e) => { setPriceRange(Number(e.target.value)); setPage(1); }}
        className="w-full accent-gray-900"
      />
      <div className="flex justify-between text-xs text-gray-500 mt-2">
        <span>$0</span>
        <span className="font-medium text-gray-900">${priceRange}</span>
      </div>
    </div>
  </aside>
);

export default SidebarFilters;