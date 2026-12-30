import { Link } from 'react-router-dom';
import { ArrowRight, Instagram, ArrowUpRight } from 'lucide-react';
import { useStoreConfig } from '../context/StoreConfigContext';

export function AboutPage() {
  const { instagramUrl, instagramHandle, brandName, brandPath } = useStoreConfig();

  return (
    <div className="mx-auto max-w-[1440px] px-4 pb-24 pt-10 sm:px-8">
      {/* 1. Our Story */}
      <section
        id="story"
        className="grid scroll-mt-28 grid-cols-1 items-center gap-12 border-b border-[#ECECE9] pb-16 lg:grid-cols-12"
      >
        <div className="lg:col-span-7">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1B4332]">
            01 / Our Story
          </p>
          <h1 className="mt-3 text-4xl font-extrabold uppercase leading-tight tracking-tight sm:text-5xl">
            {brandName}: Culture, Curated With Restraint.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#555555] sm:text-lg">
            {brandName} is an editorial sportswear and fashion destination born from the
            intersection of heritage culture and contemporary everyday style.
          </p>
        </div>
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-[#ECECE9] bg-[#F5F5F3]">
            <img
              src="/images/hero/slide-1.jpg"
              alt={`${brandName} story`}
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 2. Our Artists */}
      <section
        id="artists"
        className="scroll-mt-28 border-b border-[#ECECE9] py-16"
      >
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1B4332]">
          02 / Our Artists
        </p>
        <h2 className="mt-2 text-3xl font-extrabold uppercase tracking-tight">
          Craft, Detail &amp; Makers
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-[#ECECE9] bg-[#FAFAFA] p-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1B4332]">
              Textile Studio
            </p>
            <h3 className="mt-3 text-xl font-extrabold uppercase">Fabric &amp; Weave</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#555555]">
              Every silhouette is developed with breathable jacquard knits, combed cotton,
              and heavyweight weaves selected for structure and comfort.
            </p>
          </div>

          <div className="rounded-xl border border-[#ECECE9] bg-[#FAFAFA] p-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1B4332]">
              Graphic Direction
            </p>
            <h3 className="mt-3 text-xl font-extrabold uppercase">Archival Motifs</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#555555]">
              Inspired by classic matchday kits, regional art forms, and timeless terrace
              typography.
            </p>
          </div>

          <div className="rounded-xl border border-[#ECECE9] bg-[#FAFAFA] p-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1B4332]">
              Small-Batch Finish
            </p>
            <h3 className="mt-3 text-xl font-extrabold uppercase">Quality Control</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#555555]">
              Each drop is inspected piece-by-piece before dispatch so every stitch and
              collar sits cleanly.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Our Blog */}
      <section id="blog" className="scroll-mt-28 py-16">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1B4332]">
          03 / Our Blog
        </p>
        <h2 className="mt-2 text-3xl font-extrabold uppercase tracking-tight">
          Journal &amp; Dispatches
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <article className="overflow-hidden rounded-xl border border-[#ECECE9] bg-white">
            <img
              src="/images/hero/slide-2.jpg"
              alt="Pitch to Pavement Journal"
              className="aspect-[16/9] w-full object-cover"
            />
            <div className="p-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#1B4332]">
                Editorial // Issue 01
              </p>
              <h3 className="mt-2 text-xl font-extrabold uppercase">
                How Retro Collars &amp; Matchday Kits Shaped Streetwear
              </h3>
              <p className="mt-2 text-sm text-[#666666]">
                Exploring the evolution of football shirts from stadium floodlights to
                everyday fashion rotation.
              </p>
            </div>
          </article>

          <article className="overflow-hidden rounded-xl border border-[#ECECE9] bg-white">
            <img
              src="/images/hero/slide-3.jpg"
              alt="Seasonal Archive Care"
              className="aspect-[16/9] w-full object-cover"
            />
            <div className="p-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#1B4332]">
                Care Guide // Issue 02
              </p>
              <h3 className="mt-2 text-xl font-extrabold uppercase">
                Caring For Heavyweight Knits &amp; Vintage Jerseys
              </h3>
              <p className="mt-2 text-sm text-[#666666]">
                Simple cold-wash and air-dry habits that preserve woven crests and collar
                shapes for years.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* Instagram & CTA */}
      <div className="mt-6 flex flex-col items-start justify-between gap-8 rounded-2xl border border-[#CBE7D5] bg-[#D7EFE0]/50 p-8 sm:p-12 lg:flex-row lg:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#143D28]">
            Connect With Us
          </p>
          <h2 className="mt-2 text-3xl font-extrabold uppercase">
            Follow {instagramHandle}
          </h2>
          <p className="mt-2 max-w-xl text-sm text-[#334B3D]">
            Stay updated on upcoming drops, archival arrivals, and community styling on
            Instagram.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#111111] bg-white px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-[#111111] hover:bg-[#111111] hover:text-white"
          >
            <Instagram className="h-4 w-4" /> Instagram <ArrowUpRight className="h-4 w-4" />
          </a>
          <Link
            to={brandPath('/shop')}
            className="inline-flex items-center gap-2 rounded-full bg-[#1B4332] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-[#2D6A4F]"
          >
            Explore Collection <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
