import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Plus, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { ProductImage } from './ProductImage';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useStoreConfig } from '../../context/StoreConfigContext';
import { formatPrice } from '../../utils/format';

export function ProductCard({ product, index = 0 }) {
  const { addItem } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { currencySymbol, brandPath } = useStoreConfig();

  const sizes = product.availableSizes || Object.keys(product.stock || {});
  const inStockSizes = sizes.filter((s) => Number(product.stock?.[s] ?? 0) > 0);
  const [selectedSize, setSelectedSize] = useState(inStockSizes[0] || sizes[0] || '');
  const [feedback, setFeedback] = useState('');

  const primaryImg = product.images?.[0];
  const secondaryImg = product.images?.[1];
  const wishlisted = isInWishlist(product._id);
  const isOutOfStock = inStockSizes.length === 0;

  function handleQuickAdd(e) {
    e.preventDefault();
    e.stopPropagation();
    if (isOutOfStock) return;
    const targetSize = inStockSizes.includes(selectedSize)
      ? selectedSize
      : inStockSizes[0];
    if (!targetSize) return;

    const res = addItem(product, targetSize, 1);
    if (res.ok) {
      setFeedback('Added');
      setTimeout(() => setFeedback(''), 1400);
    } else {
      setFeedback(res.message);
      setTimeout(() => setFeedback(''), 2000);
    }
  }

  return (
    <article className="group relative flex flex-col">
      <div className="relative overflow-hidden rounded-lg border border-[#ECECE9] bg-[#F5F5F3] transition-all duration-300 group-hover:border-[#D0D0CC] group-hover:shadow-[0_12px_30px_rgba(0,0,0,0.06)]">
        <Link to={brandPath(`/product/${product.slug}`)} className="relative block">
          <ProductImage
            src={primaryImg}
            alt={product.name}
            className="transition-transform duration-700 ease-out group-hover:scale-105"
          />
          {secondaryImg && (
            <img
              src={secondaryImg}
              alt={`${product.name} alternate view`}
              loading="lazy"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
          )}
        </Link>

        {/* Corner Badges */}
        <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap gap-1.5">
          {product.dealLabel && (
            <span className="rounded-full bg-[#D7EFE0] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#143D28] shadow-sm">
              {product.dealLabel}
            </span>
          )}
          {product.isSample && (
            <span className="rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#555555] shadow-sm">
              Sample
            </span>
          )}
          {isOutOfStock && (
            <span className="rounded-full bg-[#111111] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white">
              Sold Out
            </span>
          )}
        </div>

        {/* Tactile Animated Wishlist Heart */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.84 }}
          onClick={() => toggleWishlist(product)}
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full shadow-sm backdrop-blur-md transition-all duration-200 ${
            wishlisted
              ? 'bg-[#1B4332] text-white'
              : 'bg-white/90 text-[#111111] hover:bg-white hover:scale-105'
          }`}
        >
          <Heart className={`h-4 w-4 ${wishlisted ? 'fill-white text-white' : ''}`} />
        </motion.button>

        {/* Quick Add Slide-Up Bar */}
        {!isOutOfStock && (
          <div className="absolute inset-x-2.5 bottom-2.5 translate-y-3 rounded-md border border-[#E5E5E2] bg-white/95 p-2.5 opacity-0 shadow-lg backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 focus-within:translate-y-0 focus-within:opacity-100">
            <div className="mb-2 flex flex-wrap items-center justify-center gap-1">
              {sizes.map((size) => {
                const available = Number(product.stock?.[size] ?? 0) > 0;
                return (
                  <button
                    key={size}
                    type="button"
                    disabled={!available}
                    onClick={(e) => {
                      e.preventDefault();
                      setSelectedSize(size);
                    }}
                    className={`rounded px-2 py-0.5 text-[11px] font-bold transition-colors ${
                      !available
                        ? 'cursor-not-allowed text-[#CCCCCC] line-through'
                        : selectedSize === size
                        ? 'bg-[#111111] text-white'
                        : 'bg-[#F3F3F1] text-[#111111] hover:bg-[#E5E5E2]'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={handleQuickAdd}
              className="flex w-full items-center justify-center gap-1.5 rounded bg-[#111111] px-3 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#1B4332]"
            >
              {feedback === 'Added' ? (
                <>
                  <Check className="h-3.5 w-3.5" /> Added to Bag
                </>
              ) : (
                <>
                  <Plus className="h-3.5 w-3.5" /> {feedback || 'Quick Add'}
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Editorial Product Details */}
      <div className="mt-3 flex flex-col gap-0.5 px-0.5">
        <div className="flex items-baseline justify-between gap-2">
          <Link
            to={brandPath(`/product/${product.slug}`)}
            className="truncate text-sm font-bold text-[#111111] transition-colors hover:text-[#1B4332]"
          >
            {product.name}
          </Link>
          <span className="shrink-0 text-sm font-extrabold text-[#111111]">
            {formatPrice(product.price, currencySymbol)}
          </span>
        </div>
        <div className="flex items-center justify-between text-[11px] text-[#777777]">
          <span className="uppercase tracking-[0.08em]">{product.category}</span>
          <span>{inStockSizes.length > 0 ? inStockSizes.join(' · ') : 'Sold Out'}</span>
        </div>
      </div>
    </article>
  );
}
