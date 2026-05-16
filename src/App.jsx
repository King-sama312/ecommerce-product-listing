import "./App.css";
import {
  Header,
  SidebarFilters,
  MobileFilters,
  Toolbar,
  ProductGrid,
  Pagination,
  CartDrawer,
  QuickViewModal,
  LoadingSkeleton,
  ErrorState,
  EmptyState,
} from './components';
import useProductStore from './hooks/useProductStore';

export default function App() {
  const {
    filtered,
    categories,
    brands,
    page,
    setPage,
    limit,
    setLimit,
    totalPages,
    loading,
    error,
    search,
    setSearch,
    sort,
    setSort,
    selectedCategory,
    setSelectedCategory,
    selectedBrand,
    setSelectedBrand,
    priceRange,
    setPriceRange,
    clearFilters,
    cart,
    cartCount,
    cartTotal,
    cartOpen,
    setCartOpen,
    addToCart,
    updateQty,
    removeFromCart,
    quickView,
    setQuickView,
    mobileFiltersOpen,
    setMobileFiltersOpen,
  } = useProductStore();

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      <Header
        search={search}
        setSearch={setSearch}
        cartCount={cartCount}
        onCartOpen={() => setCartOpen(true)}
        onFiltersOpen={() => setMobileFiltersOpen(true)}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          <SidebarFilters
            categories={categories}
            brands={brands}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            selectedBrand={selectedBrand}
            setSelectedBrand={setSelectedBrand}
            setPriceRange={setPriceRange}
            priceRange={priceRange}
            setPage={setPage}
          />

          <div className="flex-1 min-w-0">
            <Toolbar
              filteredCount={filtered.length}
              sort={sort}
              setSort={setSort}
              limit={limit}
              setLimit={setLimit}
              setPage={setPage}
            />

            {loading && <LoadingSkeleton limit={limit} />}

            {!loading && error && <ErrorState error={error} />}

            {!loading && !error && filtered.length === 0 && (
              <EmptyState onClearFilters={clearFilters} />
            )}

            {!loading && !error && filtered.length > 0 && (
              <>
                <ProductGrid
                  products={filtered}
                  onQuickView={setQuickView}
                  onAddToCart={addToCart}
                />
                <Pagination
                  page={page}
                  totalPages={totalPages}
                  setPage={setPage}
                />
              </>
            )}
          </div>
        </div>
      </div>

      <MobileFilters
        isOpen={mobileFiltersOpen}
        onClose={() => setMobileFiltersOpen(false)}
        categories={categories}
        brands={brands}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        selectedBrand={selectedBrand}
        setSelectedBrand={setSelectedBrand}
        priceRange={priceRange}
        setPriceRange={setPriceRange}
        setPage={setPage}
      />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        cartCount={cartCount}
        cartTotal={cartTotal}
        onUpdateQty={updateQty}
        onRemoveFromCart={removeFromCart}
      />

      <QuickViewModal
        product={quickView}
        onClose={() => setQuickView(null)}
        onAddToCart={addToCart}
      />
    </div>
  );
}
