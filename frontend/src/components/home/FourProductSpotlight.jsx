import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ProductCard } from '../common/ProductCard';
import { useStoreConfig } from '../../context/StoreConfigContext';

export function FourProductSpotlight({ products = [] }) {
  const { brandPath } = useStoreConfig();
  const fourItems = products.slice(0, 4);

  if (fourItems.length === 0) return null;

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-10 sm:px-8 lg:py-12">
      <div className="mb-6 flex items-end justify-between border-b border-[#ECECE9] pb-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#1B4332]">
            Spotlight Edit
          </p>
          <h2 className="mt-1 text-2xl font-extrabold uppercase tracking-tight sm:text-3xl">
            Featured 4-Pick
          </h2>
        </div>

        <Link
          to={brandPath('/shop?sort=popularity')}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#111111] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#111111] transition-colors hover:bg-[#111111] hover:text-white"
        >
          See All <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Horizontal scroll on mobile showing 4 products; 4-column grid on desktop */}
      <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible">
        {fourItems.map((product, idx) => (
          <div
            key={product._id}
            className="w-[62%] shrink-0 snap-start sm:w-[42%] lg:w-auto"
          >
            <ProductCard product={product} index={idx} />
          </div>
        ))}
      </div>
    </section>
  );
}
