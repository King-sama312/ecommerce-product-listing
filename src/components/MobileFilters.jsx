import { CloseIcon } from '../assets/icons';

const MobileFilters = ({
  isOpen,
  onClose,
  categories,
  brands,
  selectedCategory,
  setSelectedCategory,
  selectedBrand,
  setSelectedBrand,
  priceRange,
  setPriceRange,
  setPage,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="absolute right-0 top-0 h-full w-80 bg-white shadow-2xl p-6 overflow-y-auto">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-lg font-bold">Filters</h2>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-lg">
            <CloseIcon />
          </button>
        </div>
        <div className="space-y-8">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-3">Categories</h3>
            <div className="space-y-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => { setSelectedCategory(cat); setPage(1); }}
                  className={`block w-full text-left px-3 py-2 rounded-lg text-sm ${selectedCategory === cat ? 'bg-gray-900 text-white' : 'text-gray-600 hover:bg-gray-100'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-3">Brands</h3>
            <div className="space-y-1">
              {brands.map((b) => (
                <button
                  key={b}
                  onClick={() => { setSelectedBrand(b); setPage(1); }}
                  className={`block w-full text-left px-3 py-2 rounded-lg text-sm ${selectedBrand === b ? 'bg-gray-900 text-white' : 'text-gray-600 hover:bg-gray-100'}`}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-3">Max Price: ${priceRange}</h3>
            <input type="range" min={0} max={2000} step={50} value={priceRange} onChange={(e) => { setPriceRange(Number(e.target.value)); setPage(1); }} className="w-full accent-gray-900" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileFilters;