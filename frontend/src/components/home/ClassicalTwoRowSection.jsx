import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { ProductCard } from '../common/ProductCard';
import { useStoreConfig } from '../../context/StoreConfigContext';

export function ClassicalTwoRowSection({ products = [] }) {
  const scrollRef = useRef(null);
  const { brandPath, niche } = useStoreConfig();

  if (!products || products.length === 0) return null;

  const sectionTitle =
    niche === 'ladies'
      ? 'Classical Ethnic & Saree Collections'
      : niche === 'mens'
      ? 'Classical Menswear Collections'
      : niche === 'kids'
      ? 'Classical Kids Collections'
      : niche === 'family'
      ? 'Classical Family Collections'
      : 'Classical Football Collections';

  function scrollByAmount(dir) {
    if (!scrollRef.current) return;
    const width = scrollRef.current.clientWidth * 0.8;
    scrollRef.current.scrollBy({
      left: dir === 'left' ? -width : width,
      behavior: 'smooth'
    });
  }

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-10 sm:px-8 lg:py-14">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-[#ECECE9] pb-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#1B4332]">
            Two-Row Showcase
          </p>
          <h2 className="mt-1 text-2xl font-extrabold uppercase tracking-tight sm:text-3xl">
            {sectionTitle}
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollByAmount('left')}
            aria-label="Scroll left"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E5E2] bg-white text-[#111111] transition-colors hover:border-[#111111]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount('right')}
            aria-label="Scroll right"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E5E2] bg-white text-[#111111] transition-colors hover:border-[#111111]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
          <Link
            to={brandPath('/shop')}
            className="ml-1 inline-flex items-center gap-1.5 rounded-full border border-[#111111] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#111111] transition-colors hover:bg-[#111111] hover:text-white"
          >
            See All <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* 2-row horizontal scrollable grid: 2x2 (4 products) visible on mobile, 4x2 on desktop */}
      <div
        ref={scrollRef}
        className="no-scrollbar grid auto-cols-[48%] grid-flow-col grid-rows-2 gap-3 overflow-x-auto pb-2 snap-x snap-mandatory sm:auto-cols-[32%] lg:auto-cols-[24%] lg:gap-5"
      >
        {products.map((product, idx) => (
          <div key={product._id} className="snap-start">
            <ProductCard product={product} index={idx} />
          </div>
        ))}
      </div>
    </section>
  );
}
