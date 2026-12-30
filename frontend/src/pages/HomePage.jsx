import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Instagram,
  Play,
  Tag,
  X
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { api } from '../services/api';
import { useStoreConfig } from '../context/StoreConfigContext';
import { prefersReducedMotion, formatPrice } from '../utils/format';
import { NICHE_HERO_SLIDES, NICHE_SHELVES, NICHE_CURATED_STORIES } from '../utils/nichePresets';
import { ProductShelfRow } from '../components/home/ProductShelfRow';
import { FourProductSpotlight } from '../components/home/FourProductSpotlight';
import { ClassicalTwoRowSection } from '../components/home/ClassicalTwoRowSection';
import { InteractiveRackShowcase } from '../components/home/InteractiveRackShowcase';
import { PreFooterParallax } from '../components/home/PreFooterParallax';

const HERO_SLIDES = [
  {
    id: 'end-of-season',
    badge: 'End Of Season Sale — Live',
    headline: 'MORE THAN A GAME.',
    subheadline:
      'Wear Your Football Passion. Explore seasonal archive deals on matchday jerseys & retro football shirts.',
    ctaPrimary: { label: 'Explore Collection', to: '/shop' },
    ctaSecondary: { label: 'Shop Jerseys', to: '/shop?category=Football+Jerseys' },
    image: '/images/hero/slide-1.jpg'
  },
  {
    id: 'vintage-94',
    badge: 'Archival Drop // 1994',
    headline: 'VINTAGE & RETRO.',
    subheadline:
      'Folded collars, heavyweight jacquard knits, and silhouettes inspired by iconic European football nights.',
    ctaPrimary: { label: 'Shop Vintage', to: '/shop?category=Vintage+Jerseys' },
    ctaSecondary: { label: 'Retro Shirts', to: '/shop?category=Retro+Football+Shirts' },
    image: '/images/hero/slide-2.jpg'
  },
  {
    id: 'pitch-pavement',
    badge: 'WHITE HOUSE // Lookbook',
    headline: 'PITCH TO PAVEMENT.',
    subheadline:
      'Minimalist football-inspired fashion designed for everyday streetwear rotation.',
    ctaPrimary: { label: 'Football Fashion', to: '/shop?category=Football+Fashion' },
    ctaSecondary: { label: 'Our Story', to: '/about' },
    image: '/images/hero/slide-3.jpg'
  }
];

const CURATED_STORIES = [
  {
    tag: 'Story 01',
    title: 'THE ARRIVAL',
    description: 'Clean matchday silhouettes engineered for modern terracewear.',
    to: '/shop?category=Football+Jerseys',
    image: '/images/products/jersey-01.jpg'
  },
  {
    tag: 'Story 02',
    title: 'ARCHIVE 94',
    description: 'Heavyweight vintage knits & folded collars inspired by classic eras.',
    to: '/shop?category=Vintage+Jerseys',
    image: '/images/products/jersey-03.jpg'
  },
  {
    tag: 'Story 03',
    title: 'STREETS & PITCH',
    description: 'Editorial football fashion bridging stadium culture and daily wear.',
    to: '/shop?category=Football+Fashion',
    image: '/images/products/jersey-05.jpg'
  }
];

const INSTAGRAM_REELS = [
  {
    id: 'reel-1',
    title: 'Matchday Fit Check — Ivory Terrace',
    handle: '@white_house._',
    duration: '0:18',
    video: '/videos/reel-01.mp4',
    image: '/images/instagram/reel-01.jpg',
    caption: 'Styling the Ivory Terrace Home Shirt with relaxed everyday denim.'
  },
  {
    id: 'reel-2',
    title: '1994 Archive Collar Detail',
    handle: '@white_house._',
    duration: '0:24',
    video: '/videos/reel-02.mp4',
    image: '/images/instagram/reel-02.jpg',
    caption: 'Closer look at the heavyweight knit and heritage collar finish.'
  },
  {
    id: 'reel-3',
    title: 'Under Floodlights — Night Lookbook',
    handle: '@white_house._',
    duration: '0:15',
    video: '/videos/reel-03.mp4',
    image: '/images/instagram/reel-03.jpg',
    caption: 'Midnight Pitch Edition styled after hours.'
  },
  {
    id: 'reel-4',
    title: 'Studio Rack — End Of Season Picks',
    handle: '@white_house._',
    duration: '0:21',
    video: '/videos/reel-04.mp4',
    image: '/images/instagram/reel-04.jpg',
    caption: 'Inside the studio: our latest drops.'
  }
];

export function HomePage() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [categories, setCategories] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [activeReel, setActiveReel] = useState(null);
  const { instagramUrl, instagramHandle, brandPath, niche, currencySymbol } =
    useStoreConfig();

  const reduceMotion = prefersReducedMotion();
  const heroSlides = NICHE_HERO_SLIDES[niche] || NICHE_HERO_SLIDES.jerseys;
  const nicheShelves = NICHE_SHELVES[niche] || NICHE_SHELVES.jerseys;
  const curatedStories = NICHE_CURATED_STORIES[niche] || NICHE_CURATED_STORIES.jerseys;

  useEffect(() => {
    setSlideIndex(0);
  }, [niche]);

  useEffect(() => {
    let active = true;
    setLoadingProducts(true);
    Promise.allSettled([
      api.getCategories(niche),
      api.getProducts({ niche, limit: 32, sort: 'popularity' })
    ]).then(([catRes, prodRes]) => {
      if (!active) return;
      if (catRes.status === 'fulfilled' && catRes.value?.categories?.length) {
        setCategories(catRes.value.categories);
      }
      if (prodRes.status === 'fulfilled' && prodRes.value?.products) {
        setAllProducts(prodRes.value.products);
      }
      setLoadingProducts(false);
    });
    return () => {
      active = false;
    };
  }, [niche]);

  useEffect(() => {
    if (reduceMotion || heroSlides.length <= 1) return;
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % heroSlides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [reduceMotion, heroSlides.length]);

  const currentSlide = heroSlides[slideIndex % heroSlides.length];
  const dealProducts = allProducts.filter((p) => Boolean(p.dealLabel));

  return (
    <div className="bg-white text-[#111111]">
      {/* 1. COMPACT MINIMALIST HERO CAROUSEL (So Categories & Deals peek below!) */}
      <section className="relative overflow-hidden border-b border-[#E8E8E5] bg-[#F5F5F3]">
        <div className="relative mx-auto max-w-[1440px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide.id}
              initial={{ opacity: 0.5 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0.5 }}
              transition={{ duration: 0.4 }}
              className="grid min-h-[340px] grid-cols-1 lg:h-[400px] lg:grid-cols-12"
            >
              <div className="flex flex-col justify-between bg-white px-5 py-7 sm:px-10 sm:py-9 lg:col-span-6 lg:border-r lg:border-[#E8E8E5]">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#D7EFE0] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#143D28]">
                    <Tag className="h-3 w-3" />
                    {currentSlide.badge}
                  </span>

                  <h1 className="mt-4 text-3xl font-extrabold uppercase leading-[0.98] tracking-tight text-[#111111] sm:text-5xl">
                    {currentSlide.headline}
                  </h1>

                  <p className="mt-3 max-w-md text-xs leading-relaxed text-[#555555] sm:text-sm">
                    {currentSlide.subheadline}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2.5">
                    <Link
                      to={brandPath(currentSlide.ctaPrimary.to)}
                      className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#1B4332]"
                    >
                      {currentSlide.ctaPrimary.label}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      to={brandPath(currentSlide.ctaSecondary.to)}
                      className="inline-flex items-center gap-2 rounded-full border border-[#111111] px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#111111] transition-colors hover:bg-[#F5F5F3]"
                    >
                      {currentSlide.ctaSecondary.label}
                    </Link>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        setSlideIndex(
                          (prev) => (prev - 1 + heroSlides.length) % heroSlides.length
                        )
                      }
                      aria-label="Previous slide"
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E5E5E2] bg-white text-[#111111] hover:border-[#111111]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSlideIndex((prev) => (prev + 1) % heroSlides.length)
                      }
                      aria-label="Next slide"
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E5E5E2] bg-white text-[#111111] hover:border-[#111111]"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="relative h-56 overflow-hidden bg-[#ECECE9] sm:h-72 lg:col-span-6 lg:h-full">
                <img
                  src={currentSlide.image}
                  alt={currentSlide.headline}
                  className="h-full w-full object-cover object-center"
                />
                <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 backdrop-blur-sm">
                  {heroSlides.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSlideIndex(idx)}
                      aria-label={`Go to slide ${idx + 1}`}
                      className={`h-1.5 rounded-full transition-all ${
                        slideIndex === idx ? 'w-5 bg-[#1B4332]' : 'w-1.5 bg-[#CCCCCC]'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 2. CLEAR 8-CATEGORY STRIP (Visible immediately below compact hero) */}
      <section className="mx-auto max-w-[1440px] px-4 py-10 sm:px-8">
        <div className="mb-5 flex items-end justify-between">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#1B4332]">
              Explore All Departments
            </p>
            <h2 className="mt-0.5 text-xl font-extrabold uppercase tracking-tight sm:text-2xl">
              Shop By Category
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-[0.14em] text-[#111111] hover:text-[#1B4332]"
          >
            All Categories <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="no-scrollbar flex gap-3 overflow-x-auto pb-2 sm:grid sm:grid-cols-4 lg:grid-cols-8">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              to={brandPath(`/shop?category=${encodeURIComponent(cat.name)}`)}
              className="group w-32 shrink-0 overflow-hidden rounded-lg border border-[#ECECE9] bg-white transition-all hover:border-[#111111] sm:w-auto"
            >
              <div className="aspect-[4/4] overflow-hidden bg-[#F5F5F3]">
                <img
                  src={cat.image}
                  alt={cat.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-2.5">
                <h3 className="truncate text-xs font-extrabold text-[#111111] group-hover:text-[#1B4332]">
                  {cat.name}
                </h3>
                <p className="mt-0.5 text-[10px] font-medium text-[#777777]">
                  {cat.count > 0 ? `${cat.count} Styles` : 'Explore'}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. DEAL OF THE DAY & CATEGORY-WISE SWIPEABLE PRODUCT SHELVES */}
      {loadingProducts ? (
        <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-8">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div key={idx} className="animate-pulse">
                <div className="aspect-[4/5] rounded-lg bg-[#F3F3F1]" />
                <div className="mt-3 h-4 w-2/3 rounded bg-[#F3F3F1]" />
              </div>
            ))}
          </div>
        </div>
      ) : (
        <>
          <ProductShelfRow
            eyebrow="Limited Time"
            title="Deal Of The Day"
            badgeText="Special Offers"
            viewAllTo="/shop?sort=popularity"
            products={dealProducts}
          />

          {nicheShelves.map((shelf, idx) => (
            <div key={shelf.title}>
              <ProductShelfRow
                eyebrow={shelf.eyebrow}
                title={shelf.title}
                viewAllTo={shelf.viewAllTo}
                products={allProducts.filter((p) =>
                  shelf.categories.includes(p.category)
                )}
              />
              {idx === 0 && (
                <>
                  <FourProductSpotlight products={allProducts.slice(0, 4)} />
                  <ClassicalTwoRowSection products={allProducts} />
                </>
              )}
            </div>
          ))}
        </>
      )}

      {/* 4. INTERACTIVE DUAL-RACK STUDIO SHOWCASE */}
      <InteractiveRackShowcase products={allProducts} />

      {/* 5. CURATED STORIES */}
      <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#1B4332]">
              Editorial Drops
            </p>
            <h2 className="mt-1 text-2xl font-extrabold uppercase tracking-tight sm:text-3xl">
              Curated Stories
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {curatedStories.map((story) => (
            <Link
              key={story.title}
              to={brandPath(story.to)}
              className="group flex flex-col overflow-hidden rounded-lg border border-[#ECECE9] bg-white transition-all hover:border-[#111111]"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#F5F5F3]">
                <img
                  src={story.image}
                  alt={story.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#1B4332]">
                    {story.tag}
                  </span>
                  <h3 className="mt-1.5 text-xl font-extrabold uppercase tracking-tight text-[#111111]">
                    {story.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#666666]">
                    {story.description}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#111111] group-hover:text-[#1B4332]">
                  Explore Story <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. AUTO-SCROLLING HORIZONTAL INSTAGRAM REELS WITH FADE-IN / FADE-OUT EDGES */}
      <section className="border-t border-[#ECECE9] bg-[#FAFAFA] py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#1B4332]">
                Reels &amp; Lookbook
              </p>
              <h2 className="mt-1 text-2xl font-extrabold uppercase tracking-tight sm:text-4xl">
                FOLLOW THE CULTURE.
              </h2>
            </div>

            <a
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-full bg-[#1B4332] px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#2D6A4F]"
            >
              <Instagram className="h-4 w-4" />
              Follow {instagramHandle}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Continuous Horizontal Auto-Scroll Strip with Left & Right Edge Fades */}
        <div className="relative mx-auto max-w-[1440px] overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 bg-gradient-to-r from-[#FAFAFA] to-transparent sm:w-24" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14 bg-gradient-to-l from-[#FAFAFA] to-transparent sm:w-24" />

          <div className="flex w-max animate-reels-scroll gap-4 px-4">
            {[...INSTAGRAM_REELS, ...INSTAGRAM_REELS].map((reel, idx) => {
              const linkedProduct =
                allProducts.length > 0
                  ? allProducts[idx % Math.min(allProducts.length, 4)]
                  : null;
              return (
                <div
                  key={`${reel.id}-${idx}`}
                  className="group relative aspect-[9/15] w-48 shrink-0 overflow-hidden rounded-xl border border-[#ECECE9] bg-[#111111] sm:w-64"
                >
                  <button
                    type="button"
                    onClick={() => setActiveReel(reel)}
                    aria-label={`Preview ${reel.title}`}
                    className="block h-full w-full text-left"
                  >
                    <video
                      src={reel.video}
                      poster={reel.image}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/15" />
                  </button>

                  {/* Top Duration Pill */}
                  <div className="pointer-events-none absolute right-3 top-3 rounded-full bg-black/55 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-sm">
                    REEL · {reel.duration}
                  </div>

                  {/* Bottom Frosted-Glass Shoppable Product Pill (Matches Reference) */}
                  {linkedProduct && (
                    <Link
                      to={brandPath(`/product/${linkedProduct.slug}`)}
                      className="absolute inset-x-2.5 bottom-2.5 flex items-center gap-2.5 rounded-xl border border-white/25 bg-black/55 p-2 text-white backdrop-blur-md transition-colors hover:bg-black/75"
                    >
                      <img
                        src={linkedProduct.images?.[0] || reel.image}
                        alt={linkedProduct.name}
                        loading="lazy"
                        className="h-11 w-10 shrink-0 rounded-lg bg-white object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[11px] font-extrabold uppercase tracking-[0.06em] text-white">
                          {linkedProduct.name}
                        </p>
                        <p className="mt-0.5 text-[11px] font-bold text-[#D7EFE0]">
                          {formatPrice(linkedProduct.price, currencySymbol)}
                        </p>
                      </div>
                    </Link>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. PRE-FOOTER OPPOSING SCROLL PARALLAX + CONTACT US */}
      <PreFooterParallax />

      {/* Reel Preview Modal */}
      <AnimatePresence>
        {activeReel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
            onClick={() => setActiveReel(null)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-sm overflow-hidden rounded-2xl bg-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveReel(null)}
                aria-label="Close reel preview"
                className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#111111]"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="aspect-[9/13] bg-[#111111]">
                <video
                  src={activeReel.video}
                  poster={activeReel.image}
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-5">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1B4332]">
                  {activeReel.handle}
                </p>
                <h3 className="mt-1 text-lg font-extrabold text-[#111111]">
                  {activeReel.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#666666]">{activeReel.caption}</p>
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#111111] py-3 text-xs font-bold uppercase tracking-[0.16em] text-white hover:bg-[#1B4332]"
                >
                  <Instagram className="h-4 w-4" /> Watch on Instagram
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
