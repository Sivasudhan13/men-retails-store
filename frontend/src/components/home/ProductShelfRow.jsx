import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { ProductCard } from '../common/ProductCard';
import { useStoreConfig } from '../../context/StoreConfigContext';

export function ProductShelfRow({
  eyebrow,
  title,
  viewAllTo = '/shop',
  products = [],
  badgeText = ''
}) {
  const scrollRef = useRef(null);
  const { brandPath } = useStoreConfig();

  if (!products || products.length === 0) return null;

  function scrollByAmount(dir) {
    if (!scrollRef.current) return;
    const width = scrollRef.current.clientWidth * 0.75;
    scrollRef.current.scrollBy({
      left: dir === 'left' ? -width : width,
      behavior: 'smooth'
    });
  }

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-10 sm:px-8 lg:py-12">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-[#ECECE9] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#1B4332]">
              {eyebrow}
            </p>
            {badgeText && (
              <span className="rounded-full bg-[#D7EFE0] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#143D28]">
                {badgeText}
              </span>
            )}
          </div>
          <h2 className="mt-1 text-2xl font-extrabold uppercase tracking-tight sm:text-3xl">
            {title}
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollByAmount('left')}
            aria-label={`Scroll ${title} left`}
            className="hidden h-9 w-9 items-center justify-center rounded-full border border-[#E5E5E2] bg-white text-[#111111] transition-colors hover:border-[#111111] sm:flex"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount('right')}
            aria-label={`Scroll ${title} right`}
            className="hidden h-9 w-9 items-center justify-center rounded-full border border-[#E5E5E2] bg-white text-[#111111] transition-colors hover:border-[#111111] sm:flex"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
          <Link
            to={brandPath(viewAllTo)}
            className="ml-1 inline-flex items-center gap-1.5 rounded-full border border-[#111111] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#111111] transition-colors hover:bg-[#111111] hover:text-white"
          >
            View All <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:gap-5"
      >
        {products.map((product, idx) => (
          <div
            key={product._id}
            className="w-[68%] shrink-0 snap-start sm:w-[44%] md:w-[31%] lg:w-[23.5%]"
          >
            <ProductCard product={product} index={idx} />
          </div>
        ))}
      </div>
    </section>
  );
}
