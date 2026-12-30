import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Heart,
  Minus,
  Plus,
  ChevronLeft,
  ChevronDown,
  ChevronUp,
  Truck,
  RotateCcw,
  Ruler,
  Share2,
  Check,
  X,
  ZoomIn
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { api } from '../services/api';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useStoreConfig } from '../context/StoreConfigContext';
import { formatPrice } from '../utils/format';
import { ProductCard } from '../components/common/ProductCard';

export function ProductDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const {
    currencySymbol,
    freeShippingThreshold,
    brandPath,
    contactEmail,
    whatsappOrderNumber
  } = useStoreConfig();

  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [validationMsg, setValidationMsg] = useState('');
  const [openAccordion, setOpenAccordion] = useState('description');
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState('');
  const [copiedShare, setCopiedShare] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    setSelectedSize('');
    setQuantity(1);
    setValidationMsg('');

    api
      .getProductBySlug(slug)
      .then((res) => {
        if (!active) return;
        setProduct(res.product);
        setRelated(res.related || []);
        const sizes = res.product?.availableSizes || [];
        const firstAvailable = sizes.find(
          (s) => Number(res.product?.stock?.[s] ?? 0) > 0
        );
        if (firstAvailable) setSelectedSize(firstAvailable);
      })
      .catch((err) => {
        if (!active) return;
        setError(err.message || 'Product not found');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="mx-auto max-w-[1440px] px-4 pb-24 pt-10 sm:px-8">
        <div className="grid animate-pulse grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="grid grid-cols-2 gap-2 lg:col-span-7">
            <div className="aspect-[3/4] bg-[#F3F3F1]" />
            <div className="aspect-[3/4] bg-[#F3F3F1]" />
          </div>
          <div className="space-y-4 lg:col-span-5">
            <div className="h-7 w-2/3 bg-[#F3F3F1]" />
            <div className="h-5 w-1/4 bg-[#F3F3F1]" />
            <div className="h-24 w-full bg-[#F3F3F1]" />
            <div className="h-12 w-full bg-[#F3F3F1]" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-32 text-center">
        <h1 className="text-3xl font-extrabold uppercase">Piece Not Found</h1>
        <p className="mt-3 text-sm text-[#666666]">
          {error || 'The requested product could not be located.'}
        </p>
        <Link
          to={brandPath('/shop')}
          className="mt-8 inline-flex items-center gap-2 bg-[#111111] px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white hover:bg-[#1B4332]"
        >
          <ChevronLeft className="h-4 w-4" /> Return to Shop
        </Link>
      </div>
    );
  }

  const rawImages =
    product.images?.length > 0 ? product.images : ['/images/products/jersey-01.jpg'];
  // Build a balanced editorial gallery (2-column grid on desktop)
  const galleryImages =
    rawImages.length >= 4
      ? rawImages
      : [
          ...rawImages,
          '/images/hero/slide-1.jpg',
          '/images/instagram/reel-04.jpg'
        ].slice(0, 4);

  const sizes = product.availableSizes || Object.keys(product.stock || {});
  const currentSizeStock = selectedSize ? Number(product.stock?.[selectedSize] ?? 0) : 0;
  const totalStock = Number(product.totalStock ?? 0);
  const wishlisted = isInWishlist(product._id);

  function validateAndAdd(openDrawer = true) {
    if (!selectedSize) {
      setValidationMsg('Please select a size.');
      return false;
    }
    if (currentSizeStock <= 0) {
      setValidationMsg(`Size ${selectedSize} is currently out of stock.`);
      return false;
    }
    const res = addItem(product, selectedSize, quantity);
    if (!res.ok) {
      setValidationMsg(res.message);
      return false;
    }
    setValidationMsg('');
    if (!openDrawer) {
      navigate(brandPath('/checkout'));
    }
    return true;
  }

  async function handleShare() {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: product.name,
          url: shareUrl
        });
        return;
      } catch {
        // Fallback to copy
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 1800);
    } catch {
      // Ignore
    }
  }

  const accordions = [
    {
      id: 'description',
      label: 'Description',
      content: (
        <ul className="space-y-1.5 text-xs leading-relaxed text-[#555555]">
          {(product.details?.length
            ? product.details
            : [
                'Engineered breathable fabric construction',
                'Relaxed modern silhouette',
                'Cold gentle machine wash'
              ]
          ).map((d, i) => (
            <li key={i}>• {d}</li>
          ))}
        </ul>
      )
    },
    {
      id: 'shipping',
      label: 'Shipping',
      content: (
        <p className="text-xs leading-relaxed text-[#555555]">
          Dispatched within 24–48 business hours. Complimentary shipping on orders above{' '}
          {formatPrice(freeShippingThreshold, currencySymbol)} when configured.
        </p>
      )
    },
    {
      id: 'assistance',
      label: 'Assistance',
      content: (
        <p className="text-xs leading-relaxed text-[#555555]">
          Need sizing advice or order help? Email{' '}
          <a href={`mailto:${contactEmail}`} className="font-bold text-[#111111] underline">
            {contactEmail}
          </a>
          {whatsappOrderNumber ? ` or message +${whatsappOrderNumber} on WhatsApp.` : '.'}
        </p>
      )
    }
  ];

  return (
    <div className="mx-auto max-w-[1440px] px-4 pb-24 pt-6 sm:px-8 sm:pt-8">
      {/* Breadcrumb */}
      <div className="mb-5 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#777777]">
        <Link to={brandPath('/shop')} className="hover:text-[#111111]">
          Shop
        </Link>
        <span>/</span>
        <Link
          to={brandPath(`/shop?category=${encodeURIComponent(product.category)}`)}
          className="hover:text-[#111111]"
        >
          {product.category}
        </Link>
        <span>/</span>
        <span className="truncate text-[#111111]">{product.name}</span>
      </div>

      {/* Main Split Editorial Layout */}
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
        {/* LEFT: 2-Column Lookbook Photo Grid (Desktop) / Swipe Gallery (Mobile) */}
        <div className="lg:col-span-7">
          {/* Mobile Horizontal Swipe Gallery */}
          <div className="no-scrollbar flex snap-x snap-mandatory gap-2 overflow-x-auto pb-2 lg:hidden">
            {galleryImages.map((img, idx) => (
              <button
                key={img + idx}
                type="button"
                onClick={() => setLightboxImage(img)}
                className="relative w-[84%] shrink-0 snap-start overflow-hidden bg-[#F5F5F3]"
              >
                <img
                  src={img}
                  alt={`${product.name} view ${idx + 1}`}
                  className="aspect-[3/4] w-full object-cover"
                />
                <span className="absolute bottom-2.5 right-2.5 bg-white/90 px-2 py-0.5 text-[10px] font-bold text-[#111111]">
                  {idx + 1} / {galleryImages.length}
                </span>
              </button>
            ))}
          </div>

          {/* Desktop 2-Column Editorial Photo Grid */}
          <div className="hidden grid-cols-2 gap-1.5 lg:grid">
            {galleryImages.map((img, idx) => (
              <button
                key={img + idx}
                type="button"
                onClick={() => setLightboxImage(img)}
                className="group relative overflow-hidden bg-[#F5F5F3] text-left"
              >
                <img
                  src={img}
                  alt={`${product.name} view ${idx + 1}`}
                  className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#111111] opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
                  <ZoomIn className="h-3.5 w-3.5" />
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT: Sticky Product Details & Sharp Architectural Controls */}
        <div className="lg:sticky lg:top-28 lg:col-span-5">
          <div className="flex items-start justify-between gap-3">
            <h1 className="text-xl font-extrabold uppercase tracking-[0.04em] text-[#111111] sm:text-2xl">
              {product.name}
            </h1>
            {product.isSample && (
              <span className="shrink-0 bg-[#F2F2EF] px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#666666]">
                Sample
              </span>
            )}
          </div>

          <p className="mt-2 text-lg font-extrabold tracking-tight text-[#111111]">
            {formatPrice(product.price, currencySymbol)}
          </p>

          <p className="mt-4 text-xs leading-relaxed text-[#555555] sm:text-[13px]">
            {product.description}
          </p>

          {/* Size Header + Sizing Guide */}
          <div className="mt-7">
            <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.14em]">
              <span className="text-[#111111]">
                Size:{' '}
                <span className="text-[#666666]">
                  {selectedSize
                    ? currentSizeStock > 0
                      ? `${selectedSize} (${currentSizeStock} left)`
                      : 'Out of stock'
                    : 'Select'}
                </span>
              </span>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(true)}
                className="inline-flex items-center gap-1 text-[#555555] underline underline-offset-4 hover:text-[#111111]"
              >
                <Ruler className="h-3.5 w-3.5" /> Sizing Guide
              </button>
            </div>

            {/* Sharp Rectangular Size Grid */}
            <div className="mt-2.5 flex flex-wrap gap-2">
              {sizes.map((size) => {
                const stockCount = Number(product.stock?.[size] ?? 0);
                const available = stockCount > 0;
                const active = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    disabled={!available}
                    onClick={() => {
                      setSelectedSize(size);
                      setQuantity(1);
                      setValidationMsg('');
                    }}
                    className={`min-w-[44px] border px-3 py-2 text-xs font-bold uppercase transition-colors ${
                      !available
                        ? 'cursor-not-allowed border-[#ECECE9] bg-[#F7F7F5] text-[#CCCCCC] line-through'
                        : active
                        ? 'border-[#111111] bg-[#111111] text-white'
                        : 'border-[#D4D4D0] bg-white text-[#111111] hover:border-[#111111]'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Delivery & Returns Strip */}
          <div className="mt-5 grid grid-cols-2 gap-3 border-y border-[#ECECE9] py-3.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#555555]">
            <div className="flex items-center gap-2">
              <Truck className="h-4 w-4 shrink-0 text-[#111111]" />
              <span>Dispatch in 24–48h</span>
            </div>
            <div className="flex items-center gap-2">
              <RotateCcw className="h-4 w-4 shrink-0 text-[#111111]" />
              <span>Easy Size Exchange</span>
            </div>
          </div>

          {/* Action Buttons Stack */}
          <div className="mt-5 space-y-2.5">
            <div className="flex gap-2.5">
              {/* Quantity Box */}
              <div className="flex w-24 items-center justify-between border border-[#111111] px-2">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={currentSizeStock <= 0}
                  aria-label="Decrease quantity"
                  className="py-2.5 text-[#555555] hover:text-[#111111] disabled:opacity-30"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="text-xs font-bold">{quantity}</span>
                <button
                  type="button"
                  onClick={() =>
                    setQuantity((q) => Math.min(Math.max(1, currentSizeStock), q + 1))
                  }
                  disabled={currentSizeStock <= 0 || quantity >= currentSizeStock}
                  aria-label="Increase quantity"
                  className="py-2.5 text-[#555555] hover:text-[#111111] disabled:opacity-30"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* ADD TO CART */}
              <button
                type="button"
                disabled={totalStock <= 0 || (selectedSize && currentSizeStock <= 0)}
                onClick={() => validateAndAdd(true)}
                className="flex-1 bg-[#111111] py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#1B4332] disabled:cursor-not-allowed disabled:bg-[#E5E5E2] disabled:text-[#888888]"
              >
                {totalStock <= 0 ? 'Out of Stock' : 'Add to Cart'}
              </button>
            </div>

            {/* BUY IT NOW */}
            <button
              type="button"
              disabled={totalStock <= 0 || (selectedSize && currentSizeStock <= 0)}
              onClick={() => validateAndAdd(false)}
              className="w-full bg-[#1B4332] py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#2D6A4F] disabled:cursor-not-allowed disabled:bg-[#E5E5E2] disabled:text-[#888888]"
            >
              Buy It Now
            </button>

            {/* ADD TO FAVORITES */}
            <button
              type="button"
              onClick={() => toggleWishlist(product)}
              className="flex w-full items-center justify-center gap-2 border border-[#111111] bg-white py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#111111] transition-colors hover:bg-[#F5F5F3]"
            >
              <Heart
                className={`h-3.5 w-3.5 ${
                  wishlisted ? 'fill-[#1B4332] text-[#1B4332]' : 'text-[#111111]'
                }`}
              />
              {wishlisted ? 'Saved to Favorites' : 'Add to Favorites'}
            </button>
          </div>

          {validationMsg && (
            <p className="mt-2.5 text-xs font-semibold text-amber-700">{validationMsg}</p>
          )}

          {/* Collapsible Accordions */}
          <div className="mt-7 divide-y divide-[#E5E5E2] border-y border-[#E5E5E2]">
            {accordions.map((acc) => {
              const isOpen = openAccordion === acc.id;
              return (
                <div key={acc.id}>
                  <button
                    type="button"
                    onClick={() => setOpenAccordion(isOpen ? '' : acc.id)}
                    className="flex w-full items-center justify-between py-3.5 text-left text-[11px] font-bold uppercase tracking-[0.16em] text-[#111111]"
                  >
                    <span>{acc.label}</span>
                    {isOpen ? (
                      <ChevronUp className="h-4 w-4 text-[#666666]" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-[#666666]" />
                    )}
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden pb-4"
                      >
                        {acc.content}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Collections & Share */}
          <div className="mt-5 space-y-2.5 text-[11px] font-bold uppercase tracking-[0.14em]">
            <p className="text-[#666666]">
              Collections:{' '}
              <Link
                to={brandPath(`/shop?category=${encodeURIComponent(product.category)}`)}
                className="text-[#111111] underline-offset-4 hover:underline"
              >
                {product.category}
              </Link>
            </p>
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 text-[#111111] hover:text-[#1B4332]"
            >
              {copiedShare ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#1B4332]" /> Link Copied
                </>
              ) : (
                <>
                  <Share2 className="h-3.5 w-3.5" /> Share This
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* YOU MAY ALSO LIKE */}
      {related.length > 0 && (
        <section className="mt-20 border-t border-[#E5E5E2] pt-14">
          <h2 className="text-center text-sm font-extrabold uppercase tracking-[0.22em] text-[#111111] sm:text-base">
            You May Also Like
          </h2>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {related.map((item, idx) => (
              <ProductCard key={item._id} product={item} index={idx} />
            ))}
          </div>
        </section>
      )}

      {/* Sizing Guide Modal */}
      <AnimatePresence>
        {sizeGuideOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
            onClick={() => setSizeGuideOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-white p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#E5E5E2] pb-3">
                <h3 className="text-sm font-extrabold uppercase tracking-[0.16em]">
                  Sizing Guide (Inches)
                </h3>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(false)}
                  aria-label="Close sizing guide"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <table className="mt-4 w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#E5E5E2] text-[#666666]">
                    <th className="py-2">Size</th>
                    <th className="py-2">Chest</th>
                    <th className="py-2">Length</th>
                    <th className="py-2">Shoulder</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0F0EE] font-semibold">
                  <tr>
                    <td className="py-2.5">S</td>
                    <td>40</td>
                    <td>27</td>
                    <td>18</td>
                  </tr>
                  <tr>
                    <td className="py-2.5">M</td>
                    <td>42</td>
                    <td>28</td>
                    <td>19</td>
                  </tr>
                  <tr>
                    <td className="py-2.5">L</td>
                    <td>44</td>
                    <td>29</td>
                    <td>20</td>
                  </tr>
                  <tr>
                    <td className="py-2.5">XL</td>
                    <td>46</td>
                    <td>30</td>
                    <td>21</td>
                  </tr>
                  <tr>
                    <td className="py-2.5">XXL</td>
                    <td>48</td>
                    <td>31</td>
                    <td>22</td>
                  </tr>
                </tbody>
              </table>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lightbox Image Zoom Modal */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImage('')}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          >
            <button
              type="button"
              onClick={() => setLightboxImage('')}
              aria-label="Close zoom view"
              className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#111111]"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={lightboxImage}
              alt={product.name}
              className="max-h-[88vh] max-w-full object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
