import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '../../utils/format';
import { useStoreConfig } from '../../context/StoreConfigContext';
import { NICHE_PREFOOTER_PHOTOS } from '../../utils/nichePresets';

gsap.registerPlugin(ScrollTrigger);

export function PreFooterParallax() {
  const sectionRef = useRef(null);
  const leftColRef = useRef(null);
  const rightColRef = useRef(null);
  const reduceMotion = prefersReducedMotion();
  const { brandName, brandPath, niche } = useStoreConfig();
  const photos = NICHE_PREFOOTER_PHOTOS[niche] || NICHE_PREFOOTER_PHOTOS.jerseys;
  const LEFT_PHOTOS = photos.left;
  const RIGHT_PHOTOS = photos.right;

  useEffect(() => {
    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      if (leftColRef.current) {
        gsap.fromTo(
          leftColRef.current,
          { y: 36 },
          {
            y: -48,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true
            }
          }
        );
      }

      if (rightColRef.current) {
        gsap.fromTo(
          rightColRef.current,
          { y: -48 },
          {
            y: 36,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true
            }
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reduceMotion]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-t border-[#ECECE9] bg-white py-14 lg:py-24"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-8 px-4 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Mobile Top Photo Strip */}
        <div className="grid grid-cols-3 gap-2.5 lg:hidden">
          {LEFT_PHOTOS.map((src, i) => (
            <div
              key={src + i}
              className="aspect-[4/5] overflow-hidden rounded-lg border border-[#ECECE9] bg-[#F5F5F3]"
            >
              <img src={src} alt="White House lookbook" loading="lazy" className="h-full w-full object-cover" />
            </div>
          ))}
        </div>

        {/* Desktop Left Column — Scrolls Up */}
        <div ref={leftColRef} className="hidden grid-cols-2 gap-3 lg:col-span-3 lg:grid">
          {LEFT_PHOTOS.map((src, i) => (
            <div
              key={src + i}
              className={`overflow-hidden rounded-xl border border-[#ECECE9] bg-[#F5F5F3] ${
                i === 2 ? 'col-span-2 aspect-[16/10]' : 'aspect-[4/5]'
              }`}
            >
              <img src={src} alt="White House lookbook" loading="lazy" className="h-full w-full object-cover" />
            </div>
          ))}
        </div>

        {/* Center Brand Callout */}
        <div className="flex flex-col items-center py-2 text-center lg:col-span-6">
          <span className="rounded-full bg-[#D7EFE0] px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#143D28] sm:text-[11px]">
            Football Culture // Studio
          </span>
          <h2 className="mt-4 text-4xl font-extrabold uppercase tracking-tight text-[#111111] sm:text-6xl lg:text-7xl">
            {brandName}
          </h2>
          <p className="mt-3 max-w-md text-xs leading-relaxed text-[#666666] sm:mt-4 sm:text-base">
            Questions about sizing, custom enquiries, or upcoming seasonal jersey drops?
            Our team is ready to help.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3 sm:mt-8">
            <Link
              to={brandPath('/contact')}
              className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#1B4332]"
            >
              Contact Us <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to={brandPath('/shop')}
              className="inline-flex items-center gap-2 rounded-full border border-[#111111] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#111111] transition-colors hover:bg-[#F5F5F3]"
            >
              Shop All
            </Link>
          </div>
        </div>

        {/* Desktop Right Column — Scrolls Down */}
        <div ref={rightColRef} className="hidden grid-cols-2 gap-3 lg:col-span-3 lg:grid">
          {RIGHT_PHOTOS.map((src, i) => (
            <div
              key={src + i}
              className={`overflow-hidden rounded-xl border border-[#ECECE9] bg-[#F5F5F3] ${
                i === 0 ? 'col-span-2 aspect-[16/10]' : 'aspect-[4/5]'
              }`}
            >
              <img src={src} alt="White House collection" loading="lazy" className="h-full w-full object-cover" />
            </div>
          ))}
        </div>

        {/* Mobile Bottom Photo Strip */}
        <div className="grid grid-cols-3 gap-2.5 lg:hidden">
          {RIGHT_PHOTOS.map((src, i) => (
            <div
              key={src + i}
              className="aspect-[4/5] overflow-hidden rounded-lg border border-[#ECECE9] bg-[#F5F5F3]"
            >
              <img src={src} alt="White House collection" loading="lazy" className="h-full w-full object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
