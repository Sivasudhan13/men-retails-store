import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { useStoreConfig } from '../context/StoreConfigContext';
import { formatPrice } from '../utils/format';

export function WishlistPage() {
  const { items, removeFromWishlist } = useWishlist();
  const { addItem } = useCart();
  const { currencySymbol } = useStoreConfig();

  function handleMoveToCart(product) {
    const sizes = product.availableSizes || Object.keys(product.stock || {});
    const firstAvailable = sizes.find((s) => Number(product.stock?.[s] ?? 0) > 0);
    if (!firstAvailable) return;
    const res = addItem(product, firstAvailable, 1);
    if (res.ok) {
      removeFromWishlist(product._id);
    }
  }

  return (
    <div className="mx-auto max-w-[1440px] px-4 pb-24 pt-10 sm:px-8">
      <div className="border-b border-[#ECECE9] pb-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1B4332]">
          SAVED PIECES
        </p>
        <h1 className="mt-2 text-3xl font-extrabold uppercase tracking-tight sm:text-4xl">
          Wishlist
        </h1>
      </div>

      {items.length === 0 ? (
        <div className="mt-12 flex flex-col items-center justify-center rounded-2xl border border-[#ECECE9] bg-[#F5F5F3] py-20 text-center">
          <Heart className="h-12 w-12 text-[#BBBBBB]" />
          <h2 className="mt-4 text-2xl font-bold">No saved jerseys yet</h2>
          <p className="mt-2 max-w-md text-sm text-[#666666]">
            Tap the heart icon on any jersey to save your favorites here.
          </p>
          <Link
            to="/shop"
            className="mt-8 rounded-full bg-[#111111] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-white hover:bg-[#1B4332]"
          >
            Explore Collection
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((product) => {
            const sizes = product.availableSizes || Object.keys(product.stock || {});
            const hasStock = sizes.some((s) => Number(product.stock?.[s] ?? 0) > 0);
            return (
              <div
                key={product._id}
                className="flex flex-col overflow-hidden rounded-xl border border-[#ECECE9] bg-white transition-shadow hover:shadow-md"
              >
                <Link to={`/product/${product.slug}`} className="block overflow-hidden bg-[#F5F5F3]">
                  <img
                    src={product.images?.[0] || '/images/products/jersey-01.jpg'}
                    alt={product.name}
                    className="aspect-[4/5] w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </Link>
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#666666]">
                      {product.category}
                    </p>
                    <Link
                      to={`/product/${product.slug}`}
                      className="mt-1 block text-base font-bold text-[#111111] hover:text-[#1B4332]"
                    >
                      {product.name}
                    </Link>
                    <p className="mt-1 text-sm font-extrabold text-[#111111]">
                      {formatPrice(product.price, currencySymbol)}
                    </p>
                  </div>

                  <div className="mt-5 flex gap-2">
                    <button
                      type="button"
                      disabled={!hasStock}
                      onClick={() => handleMoveToCart(product)}
                      className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#1B4332] py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-white hover:bg-[#2D6A4F] disabled:bg-[#E5E5E3] disabled:text-[#888888]"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      {hasStock ? 'Move to Bag' : 'Out of Stock'}
                    </button>
                    <button
                      type="button"
                      onClick={() => removeFromWishlist(product._id)}
                      aria-label={`Remove ${product.name}`}
                      className="rounded-full border border-[#ECECE9] px-3 text-[#666666] hover:border-red-400 hover:text-red-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
