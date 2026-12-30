import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ArrowRight, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useStoreConfig } from '../context/StoreConfigContext';
import { formatPrice } from '../utils/format';

export function CartPage() {
  const { items, subtotal, updateQuantity, removeItem } = useCart();
  const { currencySymbol, shippingCharge, freeShippingThreshold } = useStoreConfig();

  const estimatedShipping =
    items.length > 0 && shippingCharge > 0 && subtotal < freeShippingThreshold
      ? shippingCharge
      : 0;
  const total = subtotal + estimatedShipping;

  return (
    <div className="mx-auto max-w-[1440px] px-4 pb-24 pt-10 sm:px-8">
      <div className="border-b border-[#E5E5E3] pb-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1B4332]">
          WHITE HOUSE
        </p>
        <h1 className="mt-2 text-3xl font-extrabold uppercase tracking-tight sm:text-4xl">
          Shopping Bag
        </h1>
      </div>

      {items.length === 0 ? (
        <div className="mt-12 flex flex-col items-center justify-center rounded-2xl border border-[#E5E5E3] bg-[#F6F6F4] py-20 text-center">
          <ShoppingBag className="h-12 w-12 text-[#BBBBBB]" />
          <h2 className="mt-4 text-2xl font-bold">Your bag is empty</h2>
          <p className="mt-2 max-w-md text-sm text-[#666666]">
            Add jerseys or retro shirts from our collection to proceed with an order or
            enquiry.
          </p>
          <Link
            to="/shop"
            className="mt-8 rounded-full bg-[#111111] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#1B4332]"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            {items.map((item) => (
              <div
                key={`${item.productId}-${item.size}`}
                className="flex flex-col gap-5 border-b border-[#E5E5E3] pb-6 sm:flex-row sm:items-center"
              >
                <Link
                  to={`/product/${item.slug}`}
                  className="h-32 w-24 shrink-0 overflow-hidden rounded-xl bg-[#F6F6F4]"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover"
                  />
                </Link>

                <div className="flex-1">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#666666]">
                    {item.category}
                  </p>
                  <Link
                    to={`/product/${item.slug}`}
                    className="mt-1 block text-lg font-bold text-[#111111] hover:text-[#1B4332]"
                  >
                    {item.name}
                  </Link>
                  <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-[#666666]">
                    Size: {item.size}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-6 sm:justify-end">
                  <div className="flex items-center rounded-lg border border-[#E5E5E3]">
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item.productId, item.size, item.quantity - 1)
                      }
                      aria-label="Decrease quantity"
                      className="px-3 py-2 text-[#666666] hover:text-[#111111]"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="px-3 text-sm font-bold">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item.productId, item.size, item.quantity + 1)
                      }
                      aria-label="Increase quantity"
                      className="px-3 py-2 text-[#666666] hover:text-[#111111]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <p className="w-24 text-right text-base font-extrabold">
                    {formatPrice(item.price * item.quantity, currencySymbol)}
                  </p>

                  <button
                    type="button"
                    onClick={() => removeItem(item.productId, item.size)}
                    aria-label={`Remove ${item.name}`}
                    className="text-[#888888] hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-[#E5E5E3] bg-[#F6F6F4] p-6 sm:p-8">
              <h2 className="text-lg font-extrabold uppercase tracking-tight">
                Order Summary
              </h2>
              <div className="mt-6 space-y-3 border-b border-[#E5E5E3] pb-6 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#666666]">Subtotal</span>
                  <span className="font-semibold">
                    {formatPrice(subtotal, currencySymbol)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#666666]">Shipping</span>
                  <span className="font-medium">
                    {estimatedShipping > 0
                      ? formatPrice(estimatedShipping, currencySymbol)
                      : 'Complimentary / To be confirmed'}
                  </span>
                </div>
              </div>

              <div className="mt-6 flex justify-between text-xl font-extrabold">
                <span>Total</span>
                <span>{formatPrice(total, currencySymbol)}</span>
              </div>

              <Link
                to="/checkout"
                className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-[#1B4332] py-4 text-xs font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#2D6A4F]"
              >
                Proceed to Checkout <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/shop"
                className="mt-3 block text-center text-xs font-semibold uppercase tracking-[0.14em] text-[#666666] hover:text-[#111111]"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
