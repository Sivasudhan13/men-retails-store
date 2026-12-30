import { Link } from 'react-router-dom';
import { X, Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useCart } from '../../context/CartContext';
import { useStoreConfig } from '../../context/StoreConfigContext';
import { formatPrice } from '../../utils/format';

export function CartDrawer() {
  const {
    items,
    totalCount,
    subtotal,
    isDrawerOpen,
    setIsDrawerOpen,
    updateQuantity,
    removeItem
  } = useCart();
  const { currencySymbol } = useStoreConfig();

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsDrawerOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#E5E5E3] bg-white text-[#111111]"
            aria-label="Shopping bag"
          >
            <div className="flex items-center justify-between border-b border-[#E5E5E3] px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-4 w-4 text-[#1B4332]" />
                <h2 className="text-sm font-extrabold uppercase tracking-[0.16em]">
                  Your Bag ({totalCount})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsDrawerOpen(false)}
                aria-label="Close shopping bag"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E5E5E3] hover:bg-[#F6F6F4]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <ShoppingBag className="h-10 w-10 text-[#CCCCCC]" />
                  <p className="mt-4 text-lg font-bold">Your bag is empty</p>
                  <p className="mt-1 text-sm text-[#666666]">
                    Explore our latest football jerseys and archival drops.
                  </p>
                  <Link
                    to="/shop"
                    onClick={() => setIsDrawerOpen(false)}
                    className="mt-6 rounded-full bg-[#111111] px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white hover:bg-[#1B4332]"
                  >
                    Explore Collection
                  </Link>
                </div>
              ) : (
                <div className="flex flex-col gap-5">
                  {items.map((item) => (
                    <div
                      key={`${item.productId}-${item.size}`}
                      className="flex gap-4 border-b border-[#E5E5E3] pb-5"
                    >
                      <Link
                        to={`/product/${item.slug}`}
                        onClick={() => setIsDrawerOpen(false)}
                        className="h-24 w-20 shrink-0 overflow-hidden rounded-lg bg-[#F6F6F4]"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-cover"
                        />
                      </Link>
                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              to={`/product/${item.slug}`}
                              onClick={() => setIsDrawerOpen(false)}
                              className="text-sm font-bold leading-snug text-[#111111] hover:text-[#1B4332]"
                            >
                              {item.name}
                            </Link>
                            <button
                              type="button"
                              onClick={() => removeItem(item.productId, item.size)}
                              aria-label={`Remove ${item.name}`}
                              className="text-[#888888] hover:text-red-600"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                          <p className="mt-1 text-xs font-medium uppercase tracking-[0.12em] text-[#666666]">
                            Size: {item.size}
                          </p>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="flex items-center rounded-md border border-[#E5E5E3]">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.productId, item.size, item.quantity - 1)
                              }
                              aria-label="Decrease quantity"
                              className="px-2.5 py-1 text-[#666666] hover:text-[#111111]"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="px-2.5 text-xs font-bold">{item.quantity}</span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.productId, item.size, item.quantity + 1)
                              }
                              aria-label="Increase quantity"
                              className="px-2.5 py-1 text-[#666666] hover:text-[#111111]"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <span className="text-sm font-bold">
                            {formatPrice(item.price * item.quantity, currencySymbol)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-[#E5E5E3] bg-[#F6F6F4] px-6 py-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold uppercase tracking-[0.14em] text-[#666666]">
                    Subtotal
                  </span>
                  <span className="text-lg font-extrabold">
                    {formatPrice(subtotal, currencySymbol)}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#666666]">
                  Shipping and order confirmation calculated at checkout.
                </p>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <Link
                    to="/cart"
                    onClick={() => setIsDrawerOpen(false)}
                    className="flex items-center justify-center rounded-full border border-[#111111] py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#111111] transition-colors hover:bg-[#111111] hover:text-white"
                  >
                    View Bag
                  </Link>
                  <Link
                    to="/checkout"
                    onClick={() => setIsDrawerOpen(false)}
                    className="flex items-center justify-center gap-1.5 rounded-full bg-[#1B4332] py-3 text-xs font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#2D6A4F]"
                  >
                    Checkout <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
