import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, X, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { api } from '../../services/api';
import { formatPrice } from '../../utils/format';
import { useStoreConfig } from '../../context/StoreConfigContext';

export function SearchOverlay({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef(null);
  const navigate = useNavigate();
  const { currencySymbol } = useStoreConfig();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 80);
    } else {
      setQuery('');
      setResults([]);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await api.getProducts({ search: query.trim(), limit: 6 });
        setResults(res.products || []);
      } catch {
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 250);

    return () => clearTimeout(timer);
  }, [query]);

  function handleSubmit(e) {
    e.preventDefault();
    if (!query.trim()) return;
    onClose();
    navigate(`/shop?search=${encodeURIComponent(query.trim())}`);
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex flex-col bg-white/95 backdrop-blur-xl"
          role="dialog"
          aria-modal="true"
          aria-label="Search products"
        >
          <div className="mx-auto flex w-full max-w-5xl items-center justify-between border-b border-[#E5E5E3] px-6 py-5">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#666666]">
              Search Collection
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close search"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E5E3] text-[#111111] hover:bg-[#F6F6F4]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="mx-auto w-full max-w-5xl px-6 py-10">
            <form onSubmit={handleSubmit} className="relative flex items-center border-b border-[#111111] pb-2">
              <Search className="h-6 w-6 text-[#666666]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search jerseys, vintage kits, retro shirts..."
                className="w-full bg-transparent px-4 py-3 text-2xl font-bold text-[#111111] placeholder:text-[#BBBBBB] focus:outline-none sm:text-4xl"
              />
              {query.trim() && (
                <button
                  type="submit"
                  className="shrink-0 rounded-full bg-[#111111] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-[#1B4332]"
                >
                  View All
                </button>
              )}
            </form>

            <div className="mt-8">
              {loading && (
                <p className="text-sm font-medium text-[#666666]">Searching collection...</p>
              )}

              {!loading && query.trim() && results.length === 0 && (
                <p className="text-sm text-[#666666]">
                  No pieces matched &ldquo;{query}&rdquo;. Try another keyword.
                </p>
              )}

              {!loading && results.length > 0 && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {results.map((item) => (
                    <Link
                      key={item._id}
                      to={`/product/${item.slug}`}
                      onClick={onClose}
                      className="group flex items-center gap-4 rounded-xl border border-[#E5E5E3] bg-[#F6F6F4] p-3 transition-colors hover:border-[#111111]"
                    >
                      <img
                        src={item.images?.[0] || '/images/products/jersey-01.svg'}
                        alt={item.name}
                        className="h-20 w-16 shrink-0 rounded-lg object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#666666]">
                          {item.category}
                        </p>
                        <p className="truncate text-sm font-bold text-[#111111]">
                          {item.name}
                        </p>
                        <p className="mt-1 text-xs font-semibold text-[#1B4332]">
                          {formatPrice(item.price, currencySymbol)}
                        </p>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-[#666666] group-hover:text-[#111111]" />
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
