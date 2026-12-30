import { useEffect, useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X, Search } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { api } from '../services/api';
import { ProductCard } from '../components/common/ProductCard';
import { useStoreConfig } from '../context/StoreConfigContext';

const SIZE_OPTIONS = ['S', 'M', 'L', 'XL', 'XXL'];
const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'popularity', label: 'Popularity' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' }
];

export function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { niche, brandName } = useStoreConfig();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [pagination, setPagination] = useState({ total: 0, page: 1, totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const selectedCategory = searchParams.get('category') || 'all';
  const selectedSize = searchParams.get('size') || '';
  const minPrice = searchParams.get('minPrice') || '';
  const maxPrice = searchParams.get('maxPrice') || '';
  const search = searchParams.get('search') || '';
  const deal = searchParams.get('deal') || '';
  const sort = searchParams.get('sort') || 'newest';
  const page = Number(searchParams.get('page') || 1);

  const [searchInput, setSearchInput] = useState(search);

  useEffect(() => {
    setSearchInput(search);
  }, [search]);

  useEffect(() => {
    api
      .getCategories(niche)
      .then((res) => setCategories(res.categories || []))
      .catch(() => {});
  }, [niche]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');

    api
      .getProducts({
        niche,
        category: selectedCategory === 'all' ? '' : selectedCategory,
        size: selectedSize,
        minPrice,
        maxPrice,
        search,
        deal,
        sort,
        page,
        limit: 12
      })
      .then((res) => {
        if (!active) return;
        setProducts(res.products || []);
        setPagination(res.pagination || { total: 0, page: 1, totalPages: 1 });
      })
      .catch((err) => {
        if (!active) return;
        setError(err.message || 'Unable to load products right now.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [niche, selectedCategory, selectedSize, minPrice, maxPrice, search, deal, sort, page]);

  const updateFilter = useCallback(
    (key, value) => {
      const next = new URLSearchParams(searchParams);
      if (!value || value === 'all') {
        next.delete(key);
      } else {
        next.set(key, value);
      }
      if (key !== 'page') {
        next.delete('page');
      }
      setSearchParams(next);
    },
    [searchParams, setSearchParams]
  );

  function clearAllFilters() {
    setSearchParams({});
  }

  function handleSearchSubmit(e) {
    e.preventDefault();
    updateFilter('search', searchInput.trim());
  }

  const hasActiveFilters =
    selectedCategory !== 'all' ||
    Boolean(selectedSize) ||
    Boolean(minPrice) ||
    Boolean(maxPrice) ||
    Boolean(search);

  const filterSidebar = (
    <div className="space-y-7">
      {/* Search */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#666666]">
          Search
        </h3>
        <form
          onSubmit={handleSearchSubmit}
          className="mt-3 flex overflow-hidden rounded-lg border border-[#E5E5E3] bg-[#F6F6F4]"
        >
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Keyword..."
            className="w-full bg-transparent px-3 py-2.5 text-sm text-[#111111] placeholder:text-[#999999] focus:outline-none"
          />
          <button
            type="submit"
            aria-label="Apply search"
            className="px-3 text-[#666666] hover:text-[#111111]"
          >
            <Search className="h-4 w-4" />
          </button>
        </form>
      </div>

      {/* Category */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#666666]">
          Category
        </h3>
        <div className="mt-3 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => updateFilter('category', 'all')}
            className={`text-left text-sm transition-colors ${
              selectedCategory === 'all'
                ? 'font-bold text-[#1B4332]'
                : 'font-medium text-[#444444] hover:text-[#111111]'
            }`}
          >
            All Collections
          </button>
          {categories.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => updateFilter('category', cat.name)}
              className={`flex items-center justify-between text-left text-sm transition-colors ${
                selectedCategory.toLowerCase() === cat.name.toLowerCase()
                  ? 'font-bold text-[#1B4332]'
                  : 'font-medium text-[#444444] hover:text-[#111111]'
              }`}
            >
              <span>{cat.name}</span>
              <span className="text-xs text-[#888888]">{cat.count}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Size */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#666666]">
          Size
        </h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {SIZE_OPTIONS.map((sz) => {
            const active = selectedSize === sz;
            return (
              <button
                key={sz}
                type="button"
                onClick={() => updateFilter('size', active ? '' : sz)}
                className={`rounded-md border px-3 py-1.5 text-xs font-bold transition-colors ${
                  active
                    ? 'border-[#111111] bg-[#111111] text-white'
                    : 'border-[#E5E5E3] bg-white text-[#111111] hover:border-[#111111]'
                }`}
              >
                {sz}
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#666666]">
          Price Range
        </h3>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <input
            type="number"
            min="0"
            value={minPrice}
            onChange={(e) => updateFilter('minPrice', e.target.value)}
            placeholder="Min"
            aria-label="Minimum price"
            className="rounded-lg border border-[#E5E5E3] bg-[#F6F6F4] px-3 py-2 text-sm text-[#111111] placeholder:text-[#999999] focus:border-[#111111] focus:outline-none"
          />
          <input
            type="number"
            min="0"
            value={maxPrice}
            onChange={(e) => updateFilter('maxPrice', e.target.value)}
            placeholder="Max"
            aria-label="Maximum price"
            className="rounded-lg border border-[#E5E5E3] bg-[#F6F6F4] px-3 py-2 text-sm text-[#111111] placeholder:text-[#999999] focus:border-[#111111] focus:outline-none"
          />
        </div>
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={clearAllFilters}
          className="w-full rounded-full border border-[#111111] py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#111111] transition-colors hover:bg-[#111111] hover:text-white"
        >
          Clear All Filters
        </button>
      )}
    </div>
  );

  return (
    <div className="mx-auto max-w-[1440px] px-4 pb-24 pt-10 sm:px-8">
      {/* Header */}
      <div className="border-b border-[#E5E5E3] pb-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1B4332]">
          WHITE HOUSE ARCHIVE
        </p>
        <div className="mt-2 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h1 className="text-3xl font-extrabold uppercase tracking-tight sm:text-4xl">
            {selectedCategory !== 'all'
              ? selectedCategory
              : deal === 'true'
              ? 'End Of Season Archive'
              : 'Shop All'}
          </h1>
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#666666]">
              {pagination.total} {pagination.total === 1 ? 'Product' : 'Products'}
            </span>

            <button
              type="button"
              onClick={() => setMobileFilterOpen(true)}
              className="inline-flex items-center gap-2 rounded-full border border-[#E5E5E3] bg-[#F6F6F4] px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] lg:hidden"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" /> Filters
            </button>

            <select
              value={sort}
              onChange={(e) => updateFilter('sort', e.target.value)}
              aria-label="Sort products"
              className="rounded-full border border-[#E5E5E3] bg-[#F6F6F4] px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-[#111111] focus:outline-none"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  Sort: {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <aside className="hidden lg:col-span-3 lg:block">{filterSidebar}</aside>

        <div className="lg:col-span-9">
          {error ? (
            <div className="rounded-xl border border-red-200 bg-red-50 p-8 text-center">
              <p className="font-bold text-red-800">{error}</p>
            </div>
          ) : loading ? (
            <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div key={idx} className="animate-pulse">
                  <div className="aspect-[4/5] rounded-xl bg-[#F0F0EE]" />
                  <div className="mt-3 h-4 w-3/4 rounded bg-[#F0F0EE]" />
                  <div className="mt-2 h-3 w-1/3 rounded bg-[#F0F0EE]" />
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="rounded-xl border border-[#E5E5E3] bg-[#F6F6F4] p-12 text-center">
              <p className="text-xl font-bold">No matching pieces found</p>
              <p className="mt-2 text-sm text-[#666666]">
                Try adjusting your filters or clearing your search query.
              </p>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="mt-6 rounded-full bg-[#111111] px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-[#1B4332]"
                >
                  Clear All Filters
                </button>
              )}
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4">
                {products.map((product, idx) => (
                  <ProductCard key={product._id} product={product} index={idx} />
                ))}
              </div>

              {pagination.totalPages > 1 && (
                <div className="mt-12 flex items-center justify-center gap-2">
                  {Array.from({ length: pagination.totalPages }).map((_, idx) => {
                    const p = idx + 1;
                    return (
                      <button
                        key={p}
                        type="button"
                        onClick={() => updateFilter('page', String(p))}
                        className={`h-10 w-10 rounded-full border text-xs font-bold transition-colors ${
                          pagination.page === p
                            ? 'border-[#111111] bg-[#111111] text-white'
                            : 'border-[#E5E5E3] text-[#111111] hover:border-[#111111]'
                        }`}
                      >
                        {p}
                      </button>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {mobileFilterOpen && (
          <div className="fixed inset-0 z-50 flex justify-end lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFilterOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="relative z-10 h-full w-[86%] max-w-sm overflow-y-auto border-l border-[#E5E5E3] bg-white p-6"
            >
              <div className="mb-6 flex items-center justify-between border-b border-[#E5E5E3] pb-4">
                <h2 className="text-sm font-extrabold uppercase tracking-[0.16em]">
                  Filter Collection
                </h2>
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(false)}
                  aria-label="Close filters"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E5E5E3]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              {filterSidebar}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
