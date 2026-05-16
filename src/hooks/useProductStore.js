import { useState, useEffect, useMemo } from 'react';

const API_URL = 'https://api.freeapi.app/api/v1/public/randomproducts';

export default function useProductStore() {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(12);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('default');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [priceRange, setPriceRange] = useState(2000);

  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [quickView, setQuickView] = useState(null);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`${API_URL}?page=${page}&limit=${limit}`);
        const json = await res.json();
        if (json.success) {
          setProducts(json.data.data);
          setTotalPages(json.data.totalPages);
        } else {
          setError('Failed to load products');
        }
      } catch {
        setError('Something went wrong');
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [page, limit]);

  // Derive unique filters from current page
  const allLoaded = useMemo(() => products, [products]);
  const categories = useMemo(() => ['All', ...new Set(allLoaded.map((p) => p.category))], [allLoaded]);
  const brands = useMemo(() => ['All', ...new Set(allLoaded.map((p) => p.brand))], [allLoaded]);

  // Filter + Sort (client-side on current page data)
  const filtered = useMemo(() => {
    let data = [...products];

    if (search.trim()) {
      const q = search.toLowerCase();
      data = data.filter((p) => p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
    }
    if (selectedCategory !== 'All') data = data.filter((p) => p.category === selectedCategory);
    if (selectedBrand !== 'All') data = data.filter((p) => p.brand === selectedBrand);
    data = data.filter((p) => p.price <= priceRange);

    if (sort === 'price-asc') data.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') data.sort((a, b) => b.price - a.price);
    if (sort === 'rating') data.sort((a, b) => b.rating - a.rating);

    return data;
  }, [products, search, selectedCategory, selectedBrand, priceRange, sort]);

  // Cart helpers
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { ...product, qty: 1 }];
    });
    setCartOpen(true);
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const removeFromCart = (id) => setCart((prev) => prev.filter((i) => i.id !== id));

  const clearFilters = () => {
    setSearch('');
    setSelectedCategory('All');
    setSelectedBrand('All');
    setPriceRange(2000);
    setSort('default');
  };

  return {
    // Data
    products,
    filtered,
    categories,
    brands,
    // Pagination
    page,
    setPage,
    limit,
    setLimit,
    totalPages,
    // Loading states
    loading,
    error,
    // Filters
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
    // Cart
    cart,
    cartCount,
    cartTotal,
    cartOpen,
    setCartOpen,
    addToCart,
    updateQty,
    removeFromCart,
    // Quick view
    quickView,
    setQuickView,
    // Mobile filters
    mobileFiltersOpen,
    setMobileFiltersOpen,
  };
}
