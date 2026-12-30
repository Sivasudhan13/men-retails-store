import { Link } from 'react-router-dom';
import { Instagram, ArrowUpRight, Facebook, MessageCircle, Globe } from 'lucide-react';
import { useStoreConfig } from '../../context/StoreConfigContext';

function PinterestIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.237 2.636 7.855 6.356 9.312-.088-.791-.167-2.005.035-2.868.181-.78 1.172-4.97 1.172-4.97s-.299-.6-.299-1.486c0-1.39.806-2.428 1.81-2.428.852 0 1.264.64 1.264 1.408 0 .858-.546 2.14-.828 3.33-.236.995.5 1.807 1.48 1.807 1.778 0 3.144-1.874 3.144-4.58 0-2.393-1.72-4.068-4.176-4.068-2.845 0-4.516 2.135-4.516 4.34 0 .859.331 1.781.745 2.281a.3.3 0 0 1 .069.288l-.278 1.133c-.044.183-.145.223-.335.134-1.249-.581-2.03-2.407-2.03-3.874 0-3.154 2.292-6.052 6.608-6.052 3.469 0 6.165 2.473 6.165 5.776 0 3.447-2.173 6.22-5.19 6.22-1.013 0-1.965-.525-2.291-1.148l-.623 2.378c-.226.869-.835 1.958-1.244 2.621.937.29 1.931.446 2.962.446 5.523 0 10-4.477 10-10S17.523 2 12 2Z" />
    </svg>
  );
}

export function Footer() {
  const {
    instagramUrl,
    instagramHandle,
    contactEmail,
    brandName,
    address,
    location,
    brandPath
  } = useStoreConfig();

  return (
    <footer className="border-t border-[#E5E5E3] bg-[#F6F6F4] text-[#111111]">
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to={brandPath('/')} className="text-xl font-extrabold uppercase tracking-[0.2em]">
              {brandName}
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#666666]">
              More Than A Game. Curating modern apparel, archival silhouettes, and
              everyday fashion.
            </p>

            {/* Social Links: Instagram active, Facebook/Pinterest/WhatsApp non-navigating placeholders */}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <a
                href={instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#1B4332] bg-[#D7EFE0] px-3.5 py-2 text-xs font-bold text-[#143D28] transition-colors hover:bg-[#1B4332] hover:text-white"
              >
                <Instagram className="h-3.5 w-3.5" />
                <span>{instagramHandle}</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>

              <a
                href="#facebook"
                onClick={(e) => e.preventDefault()}
                aria-label="Facebook (Coming soon)"
                title="Facebook (Coming soon)"
                className="flex h-9 w-9 cursor-default items-center justify-center rounded-full border border-[#D4D4D0] bg-white text-[#666666] opacity-75"
              >
                <Facebook className="h-4 w-4" />
              </a>

              <a
                href="#pinterest"
                onClick={(e) => e.preventDefault()}
                aria-label="Pinterest (Coming soon)"
                title="Pinterest (Coming soon)"
                className="flex h-9 w-9 cursor-default items-center justify-center rounded-full border border-[#D4D4D0] bg-white text-[#666666] opacity-75"
              >
                <PinterestIcon className="h-4 w-4" />
              </a>

              <a
                href="#whatsapp"
                onClick={(e) => e.preventDefault()}
                aria-label="WhatsApp (Coming soon)"
                title="WhatsApp (Coming soon)"
                className="flex h-9 w-9 cursor-default items-center justify-center rounded-full border border-[#D4D4D0] bg-white text-[#666666] opacity-75"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#666666]">
              Shop
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm font-medium text-[#333333]">
              <li>
                <Link to={brandPath('/shop?sort=newest')} className="hover:text-[#1B4332]">
                  New In
                </Link>
              </li>
              <li>
                <Link to={brandPath('/shop?category=Shirts')} className="hover:text-[#1B4332]">
                  Shirts
                </Link>
              </li>
              <li>
                <Link to={brandPath('/shop?category=T-Shirts')} className="hover:text-[#1B4332]">
                  T-Shirts
                </Link>
              </li>
              <li>
                <Link to={brandPath('/shop?category=Football+Jerseys')} className="hover:text-[#1B4332]">
                  Jerseys &amp; Archive
                </Link>
              </li>
              <li>
                <Link to={brandPath('/shop')} className="hover:text-[#1B4332]">
                  Shop All
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#666666]">
              About &amp; Care
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm font-medium text-[#333333]">
              <li>
                <Link to={brandPath('/about#story')} className="hover:text-[#1B4332]">
                  Our Story
                </Link>
              </li>
              <li>
                <Link to={brandPath('/about#artists')} className="hover:text-[#1B4332]">
                  Our Artists
                </Link>
              </li>
              <li>
                <Link to={brandPath('/about#blog')} className="hover:text-[#1B4332]">
                  Our Blog
                </Link>
              </li>
              <li>
                <Link to={brandPath('/wishlist')} className="hover:text-[#1B4332]">
                  Wishlist
                </Link>
              </li>
              <li>
                <Link to={brandPath('/contact')} className="hover:text-[#1B4332]">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#666666]">
              Client Concierge
            </h3>
            <p className="mt-4 text-sm text-[#666666]">
              Questions on sizing, availability, or order enquiries?
            </p>
            <a
              href={`mailto:${contactEmail}`}
              className="mt-2 inline-block text-sm font-bold text-[#111111] underline-offset-4 hover:underline"
            >
              {contactEmail}
            </a>
            <p className="mt-3 text-xs leading-relaxed text-[#666666]">
              {address} · {location}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#E5E5E3] pt-6 text-xs text-[#666666] sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} {brandName}. All rights reserved.</p>

          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4D4D0] bg-white px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#111111]">
              <Globe className="h-3.5 w-3.5 text-[#1B4332]" />
              India (INR ₹)
            </span>
            <p className="font-semibold uppercase tracking-[0.16em]">More Than A Game.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
