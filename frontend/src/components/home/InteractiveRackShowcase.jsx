import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ShoppingBag, ArrowRight, Sparkles } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useStoreConfig } from '../../context/StoreConfigContext';
import { formatPrice } from '../../utils/format';

export function InteractiveRackShowcase({ products = [] }) {
  const rackItems = products.slice(0, 8);
  const leftRack = rackItems.slice(0, 4);
  const rightRack = rackItems.slice(4, 8);

  const [selected, setSelected] = useState(rackItems[0] || null);
  const [selectedSize, setSelectedSize] = useState('');
  const [addedMsg, setAddedMsg] = useState('');

  const { addItem } = useCart();
  const { currencySymbol, brandPath } = useStoreConfig();

  useEffect(() => {
    if (!selected && rackItems.length > 0) {
      setSelected(rackItems[0]);
    }
  }, [rackItems, selected]);

  useEffect(() => {
    if (!selected) return;
    const sizes = selected.availableSizes || Object.keys(selected.stock || {});
    const firstAvail = sizes.find((s) => Number(selected.stock?.[s] ?? 0) > 0);
    setSelectedSize(firstAvail || '');
    setAddedMsg('');
  }, [selected]);

  if (rackItems.length === 0 || !selected) return null;

  const sizes = selected.availableSizes || Object.keys(selected.stock || {});

  function handleAdd() {
    if (!selectedSize) return;
    const res = addItem(selected, selectedSize, 1);
    if (res.ok) {
      setAddedMsg('Added to Bag');
      setTimeout(() => setAddedMsg(''), 1600);
    } else {
      setAddedMsg(res.message);
    }
  }

  function renderRackColumn(items, side) {
    const loopItems = [...items, ...items];
    const animClass = side === 'left' ? 'animate-rack-left' : 'animate-rack-right';

    return (
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between border-b border-[#E5E5E2] pb-2">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#666666]">
            {side === 'left' ? 'Rack 01 // Matchday' : 'Rack 02 // Archive'}
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-[#1B4332]" />
        </div>

        {/* Opposing auto-scroll container with fade-in / fade-out masks & hover pause */}
        <div className="rack-scroll-container relative overflow-hidden lg:h-[430px]">
          {/* Mobile left/right edge fade masks */}
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[#FAFAFA] to-transparent lg:hidden" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[#FAFAFA] to-transparent lg:hidden" />

          {/* Desktop top/bottom edge fade masks */}
          <div className="pointer-events-none absolute inset-x-0 top-0 z-10 hidden h-10 bg-gradient-to-b from-[#FAFAFA] to-transparent lg:block" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 hidden h-10 bg-gradient-to-t from-[#FAFAFA] to-transparent lg:block" />

          <div
            className={`flex w-max gap-2.5 py-1 lg:w-full lg:flex-col lg:gap-3 ${animClass}`}
          >
            {loopItems.map((item, idx) => {
              const isActive = selected._id === item._id;
              return (
                <button
                  key={`${item._id}-${idx}`}
                  type="button"
                  onClick={() => setSelected(item)}
                  className={`group flex w-52 shrink-0 items-center gap-3 rounded-xl border p-2 text-left transition-all duration-200 lg:w-full lg:p-2.5 ${
                    isActive
                      ? 'border-[#1B4332] bg-[#F2FAF5] shadow-sm'
                      : 'border-[#ECECE9] bg-white hover:border-[#111111]'
                  }`}
                >
                  <div className="h-14 w-12 shrink-0 overflow-hidden rounded-lg bg-[#F5F5F3] lg:h-16 lg:w-14">
                    <img
                      src={item.images?.[0] || '/images/products/jersey-01.jpg'}
                      alt={item.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-bold text-[#111111]">
                      {item.name}
                    </p>
                    <p className="mt-0.5 truncate text-[10px] uppercase tracking-[0.1em] text-[#666666]">
                      {item.category}
                    </p>
                    <p className="mt-1 text-xs font-extrabold text-[#1B4332]">
                      {formatPrice(item.price, currencySymbol)}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  return (
    <section className="border-y border-[#ECECE9] bg-[#FAFAFA] py-12 lg:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <div className="mb-8 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#1B4332]">
              <Sparkles className="h-3.5 w-3.5" /> Interactive Studio Rack
            </p>
            <h2 className="mt-1 text-2xl font-extrabold uppercase tracking-tight sm:text-4xl">
              Pick From The Rack
            </h2>
            <p className="mt-1 text-xs text-[#666666] sm:text-sm">
              Hover to pause either rack, then tap any jersey to inspect it on center
              stage.
            </p>
          </div>
          <Link
            to={brandPath('/shop')}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#111111] hover:text-[#1B4332]"
          >
            Browse Full Rack <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Rack (Order 2 on mobile, Order 1 on desktop) */}
          <div className="order-2 lg:order-1 lg:col-span-3">
            {renderRackColumn(leftRack, 'left')}
          </div>

          {/* Center Stage Display (Order 1 on mobile) */}
          <div className="order-1 lg:order-2 lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#E5E5E2] bg-white p-4 shadow-sm sm:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selected._id}
                  initial={{ opacity: 0, y: 8, scale: 0.99 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.99 }}
                  transition={{ duration: 0.25 }}
                  className="grid grid-cols-1 items-center gap-5 sm:grid-cols-12 sm:gap-6"
                >
                  <div className="overflow-hidden rounded-xl bg-[#F5F5F3] sm:col-span-6">
                    <img
                      src={selected.images?.[0] || '/images/products/jersey-01.jpg'}
                      alt={selected.name}
                      className="aspect-[4/4] w-full object-cover sm:aspect-[4/5]"
                    />
                  </div>

                  <div className="flex flex-col justify-between sm:col-span-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="rounded-full bg-[#D7EFE0] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#143D28]">
                          {selected.category}
                        </span>
                        {selected.dealLabel && (
                          <span className="rounded-full bg-[#111111] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-white">
                            {selected.dealLabel}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-2.5 text-lg font-extrabold uppercase leading-tight text-[#111111] sm:text-2xl">
                        {selected.name}
                      </h3>

                      <p className="mt-1.5 text-lg font-extrabold text-[#1B4332] sm:text-xl">
                        {formatPrice(selected.price, currencySymbol)}
                      </p>

                      <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-[#666666] sm:line-clamp-3">
                        {selected.description}
                      </p>

                      <div className="mt-4">
                        <p className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#555555]">
                          Select Size
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {sizes.map((sz) => {
                            const avail = Number(selected.stock?.[sz] ?? 0) > 0;
                            return (
                              <button
                                key={sz}
                                type="button"
                                disabled={!avail}
                                onClick={() => setSelectedSize(sz)}
                                className={`rounded-md border px-2.5 py-1 text-xs font-bold transition-colors ${
                                  !avail
                                    ? 'cursor-not-allowed border-[#ECECE9] text-[#CCCCCC] line-through'
                                    : selectedSize === sz
                                    ? 'border-[#111111] bg-[#111111] text-white'
                                    : 'border-[#D4D4D0] text-[#111111] hover:border-[#111111]'
                                }`}
                              >
                                {sz}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-1">
                      <button
                        type="button"
                        disabled={!selectedSize}
                        onClick={handleAdd}
                        className="flex w-full items-center justify-center gap-1.5 rounded-full bg-[#1B4332] py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#2D6A4F] disabled:bg-[#E5E5E3] disabled:text-[#888888] sm:py-3"
                      >
                        <ShoppingBag className="h-3.5 w-3.5" />
                        {addedMsg || 'Add to Bag'}
                      </button>
                      <Link
                        to={brandPath(`/product/${selected.slug}`)}
                        className="flex w-full items-center justify-center gap-1.5 rounded-full border border-[#111111] py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#111111] transition-colors hover:bg-[#111111] hover:text-white"
                      >
                        Details <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right Rack (Order 3) */}
          <div className="order-3 lg:col-span-3">
            {renderRackColumn(rightRack, 'right')}
          </div>
        </div>
      </div>
    </section>
  );
}
