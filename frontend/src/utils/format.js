export function formatPrice(amount, symbol = '₹') {
  const num = Number(amount) || 0;
  return `${symbol}${num.toLocaleString('en-IN')}`;
}

export function buildWhatsAppOrderUrl(whatsappNumber, orderSummaryText) {
  const cleanNumber = String(whatsappNumber || '').replace(/[^\d]/g, '');
  if (!cleanNumber) return '';
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(orderSummaryText)}`;
}

export function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
