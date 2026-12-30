import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, MessageCircle, Lock } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useStoreConfig } from '../context/StoreConfigContext';
import { api } from '../services/api';
import { buildWhatsAppOrderUrl, formatPrice } from '../utils/format';

export function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const { user } = useAuth();
  const {
    currencySymbol,
    shippingCharge,
    freeShippingThreshold,
    onlinePaymentsEnabled,
    whatsappOrderNumber
  } = useStoreConfig();

  const [form, setForm] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    mobile: user?.phone || '',
    address: '',
    city: '',
    state: '',
    pinCode: '',
    notes: ''
  });

  const [paymentMethod, setPaymentMethod] = useState('enquiry');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const computedShipping =
    items.length > 0 && shippingCharge > 0 && subtotal < freeShippingThreshold
      ? shippingCharge
      : 0;
  const finalTotal = subtotal + computedShipping;

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (items.length === 0) return;

    setSubmitting(true);
    setError('');

    try {
      const payload = {
        customerDetails: {
          fullName: form.fullName.trim(),
          email: form.email.trim(),
          mobile: form.mobile.trim(),
          address: form.address.trim(),
          city: form.city.trim(),
          state: form.state.trim(),
          pinCode: form.pinCode.trim()
        },
        items: items.map((item) => ({
          productId: item.productId,
          size: item.size,
          quantity: item.quantity
        })),
        paymentMethod,
        notes: form.notes.trim()
      };

      const res = await api.createOrder(payload);
      setConfirmedOrder(res.order);
      clearCart();
    } catch (err) {
      setError(
        err.details?.[0]?.message || err.message || 'Could not place order. Please review your details.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (confirmedOrder) {
    const waText = [
      `Hello WHITE HOUSE, I have placed an order enquiry (${confirmedOrder.orderNumber}).`,
      ...confirmedOrder.items.map(
        (i) => `- ${i.name} (Size ${i.size}) x${i.quantity}`
      ),
      `Total: ${formatPrice(confirmedOrder.total, currencySymbol)}`
    ].join('\n');
    const waUrl = buildWhatsAppOrderUrl(whatsappOrderNumber, waText);

    return (
      <div className="mx-auto max-w-2xl px-4 pb-24 pt-16 sm:px-8">
        <div className="rounded-2xl border border-[#CBE7D5] bg-[#F6F6F4] p-8 sm:p-10">
          <CheckCircle2 className="h-10 w-10 text-[#1B4332]" />
          <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-[#1B4332]">
            Order Recorded
          </p>
          <h1 className="mt-2 text-3xl font-extrabold uppercase">
            {confirmedOrder.orderNumber}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#555555]">
            Your order enquiry has been validated against live inventory and saved. Our
            team will confirm dispatch and payment details with you directly.
          </p>

          <div className="mt-6 space-y-2 border-y border-[#E5E5E3] py-4 text-sm">
            {confirmedOrder.items.map((item, idx) => (
              <div key={idx} className="flex justify-between">
                <span>
                  {item.name} ({item.size}) &times; {item.quantity}
                </span>
                <span className="font-semibold">
                  {formatPrice(item.unitPrice * item.quantity, currencySymbol)}
                </span>
              </div>
            ))}
            <div className="flex justify-between pt-2 text-lg font-extrabold">
              <span>Total</span>
              <span>{formatPrice(confirmedOrder.total, currencySymbol)}</span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {waUrl && (
              <a
                href={waUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#1B4332] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-[#2D6A4F]"
              >
                <MessageCircle className="h-4 w-4" /> Share on WhatsApp
              </a>
            )}
            <Link
              to="/shop"
              className="inline-flex items-center rounded-full border border-[#111111] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] hover:bg-[#111111] hover:text-white"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-32 text-center">
        <h1 className="text-3xl font-extrabold uppercase">Your bag is empty</h1>
        <p className="mt-3 text-sm text-[#666666]">
          Add items to your bag before checking out.
        </p>
        <Link
          to="/shop"
          className="mt-8 inline-block rounded-full bg-[#111111] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-white"
        >
          Shop Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1440px] px-4 pb-24 pt-10 sm:px-8">
      <div className="border-b border-[#E5E5E3] pb-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1B4332]">
          WHITE HOUSE
        </p>
        <h1 className="mt-2 text-3xl font-extrabold uppercase tracking-tight sm:text-4xl">
          Checkout
        </h1>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12"
      >
        {/* Customer Details */}
        <div className="space-y-8 lg:col-span-7">
          <div>
            <h2 className="text-xl font-extrabold uppercase tracking-tight">
              Customer Information
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-[0.14em] text-[#666666]">
                  Full Name *
                </label>
                <input
                  required
                  name="fullName"
                  value={form.fullName}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-[#D4D4D0] bg-white px-4 py-3 text-sm text-[#111111] focus:border-[#1B4332] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-[0.14em] text-[#666666]">
                  Email *
                </label>
                <input
                  required
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-[#D4D4D0] bg-white px-4 py-3 text-sm text-[#111111] focus:border-[#1B4332] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-[0.14em] text-[#666666]">
                  Mobile Number *
                </label>
                <input
                  required
                  name="mobile"
                  value={form.mobile}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-[#D4D4D0] bg-white px-4 py-3 text-sm text-[#111111] focus:border-[#1B4332] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-[0.14em] text-[#666666]">
                  Delivery Address *
                </label>
                <input
                  required
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-[#D4D4D0] bg-white px-4 py-3 text-sm text-[#111111] focus:border-[#1B4332] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-[0.14em] text-[#666666]">
                  City *
                </label>
                <input
                  required
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-[#D4D4D0] bg-white px-4 py-3 text-sm text-[#111111] focus:border-[#1B4332] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-[0.14em] text-[#666666]">
                  State *
                </label>
                <input
                  required
                  name="state"
                  value={form.state}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-[#D4D4D0] bg-white px-4 py-3 text-sm text-[#111111] focus:border-[#1B4332] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-[0.14em] text-[#666666]">
                  PIN Code *
                </label>
                <input
                  required
                  name="pinCode"
                  value={form.pinCode}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-[#D4D4D0] bg-white px-4 py-3 text-sm text-[#111111] focus:border-[#1B4332] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-[0.14em] text-[#666666]">
                  Order Notes (Optional)
                </label>
                <input
                  name="notes"
                  value={form.notes}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-[#D4D4D0] bg-white px-4 py-3 text-sm text-[#111111] focus:border-[#1B4332] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Payment / Order Method */}
          <div className="border-t border-[#E5E5E3] pt-8">
            <h2 className="text-xl font-extrabold uppercase tracking-tight">
              Order &amp; Payment Method
            </h2>
            <div className="mt-4 space-y-3">
              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#D4D4D0] bg-[#F6F6F4] p-4">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="enquiry"
                  checked={paymentMethod === 'enquiry'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="mt-1 accent-[#1B4332]"
                />
                <div>
                  <p className="text-sm font-bold">Direct Order Enquiry</p>
                  <p className="mt-0.5 text-xs text-[#666666]">
                    Reserve your items and receive direct confirmation from WHITE HOUSE.
                  </p>
                </div>
              </label>

              {whatsappOrderNumber && (
                <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#D4D4D0] bg-[#F6F6F4] p-4">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="whatsapp"
                    checked={paymentMethod === 'whatsapp'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="mt-1 accent-[#1B4332]"
                  />
                  <div>
                    <p className="text-sm font-bold">WhatsApp Order Concierge</p>
                    <p className="mt-0.5 text-xs text-[#666666]">
                      Create your order reference and continue directly on WhatsApp.
                    </p>
                  </div>
                </label>
              )}

              {onlinePaymentsEnabled ? (
                <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#D4D4D0] bg-[#F6F6F4] p-4">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="online"
                    checked={paymentMethod === 'online'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="mt-1 accent-[#1B4332]"
                  />
                  <div>
                    <p className="text-sm font-bold">Online Payment</p>
                    <p className="mt-0.5 text-xs text-[#666666]">
                      Pay securely via configured gateway.
                    </p>
                  </div>
                </label>
              ) : (
                <div className="flex items-center gap-2.5 rounded-xl border border-[#E5E5E3] bg-[#FAFAFA] p-4 text-xs text-[#666666]">
                  <Lock className="h-4 w-4 shrink-0" />
                  <span>
                    Online card/UPI checkout is currently disabled until payment gateway
                    credentials are configured.
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-[#E5E5E3] bg-[#F6F6F4] p-6 sm:p-8">
            <h2 className="text-lg font-extrabold uppercase tracking-tight">
              Order Summary
            </h2>

            <div className="mt-6 space-y-4 border-b border-[#E5E5E3] pb-6">
              {items.map((item) => (
                <div
                  key={`${item.productId}-${item.size}`}
                  className="flex items-center justify-between gap-4 text-sm"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-14 w-11 rounded-md object-cover bg-white"
                    />
                    <div>
                      <p className="font-bold text-[#111111]">{item.name}</p>
                      <p className="text-xs text-[#666666]">
                        Size {item.size} &times; {item.quantity}
                      </p>
                    </div>
                  </div>
                  <span className="font-bold">
                    {formatPrice(item.price * item.quantity, currencySymbol)}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-5 space-y-2.5 border-b border-[#E5E5E3] pb-5 text-sm">
              <div className="flex justify-between">
                <span className="text-[#666666]">Subtotal</span>
                <span className="font-semibold">
                  {formatPrice(subtotal, currencySymbol)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#666666]">Shipping</span>
                <span className="font-medium">
                  {computedShipping > 0
                    ? formatPrice(computedShipping, currencySymbol)
                    : 'Complimentary'}
                </span>
              </div>
            </div>

            <div className="mt-5 flex justify-between text-xl font-extrabold">
              <span>Total</span>
              <span>{formatPrice(finalTotal, currencySymbol)}</span>
            </div>

            {error && (
              <p className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="mt-6 w-full rounded-full bg-[#1B4332] py-4 text-xs font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#2D6A4F] disabled:opacity-50"
            >
              {submitting ? 'Validating Inventory...' : 'Submit Order Enquiry'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
