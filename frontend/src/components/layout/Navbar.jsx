import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Search,
  Heart,
  ShoppingBag,
  Menu,
  X,
  User,
  ChevronDown
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useAuth } from '../../context/AuthContext';
import { useStoreConfig } from '../../context/StoreConfigContext';
import { formatPrice } from '../../utils/format';
import { SearchOverlay } from './SearchOverlay';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [openDesktopMenu, setOpenDesktopMenu] = useState('');
  const [openMobileGroup, setOpenMobileGroup] = useState('Shop All');

  const { totalCount, setIsDrawerOpen } = useCart();
  const { items: wishlistItems } = useWishlist();
  const { user } = useAuth();
  const { currencySymbol, freeShippingThreshold, brandName, brandPath, niche } =
    useStoreConfig();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDesktopMenu('');
  }, [location.pathname, location.search, location.hash]);

  const shopSubItems =
    niche === 'ladies'
      ? [
          { label: 'Sarees', to: '/shop?category=Sarees' },
          { label: 'Kurtis', to: '/shop?category=Kurtis' },
          { label: 'Ethnic Wear', to: '/shop?category=Ethnic+Wear' },
          { label: 'Dresses', to: '/shop?category=Dresses' },
          { label: 'Co-ord Sets', to: '/shop?category=Co-ord+Sets' }
        ]
      : niche === 'kids'
      ? [
          { label: 'Boys Clothing', to: '/shop?category=Boys+Clothing' },
          { label: 'Girls Clothing', to: '/shop?category=Girls+Clothing' },
          { label: 'Kids Ethnic Wear', to: '/shop?category=Kids+Ethnic+Wear' },
          { label: 'Co-ord Sets', to: '/shop?category=Co-ord+Sets' }
        ]
      : niche === 'family'
      ? [
          { label: "Men's Collection", to: "/shop?category=Men's+Collection" },
          { label: "Women's Collection", to: "/shop?category=Women's+Collection" },
          { label: 'Boys Collection', to: '/shop?category=Boys+Collection' },
          { label: 'Girls Collection', to: '/shop?category=Girls+Collection' },
          { label: 'Family Matching Sets', to: '/shop?category=Family+Matching+Sets' },
          { label: 'Festive Sets', to: '/shop?category=Festive+Sets' }
        ]
      : [
          { label: 'Shirts', to: '/shop?category=Shirts' },
          { label: 'T-Shirts', to: '/shop?category=T-Shirts' },
          { label: 'Jackets', to: '/shop?category=Jackets' },
          { label: 'Hoodies', to: '/shop?category=Hoodies' },
          { label: 'Polos', to: '/shop?category=Polos' },
          { label: 'Trousers', to: '/shop?category=Trousers' }
        ];

  const navItems = [
    {
      label: 'Shop All',
      to: '/shop',
      children: shopSubItems
    },
    {
      label: 'New In',
      to: '/shop?sort=newest'
    },
    {
      label: 'Collections',
      to: '/shop?deal=true',
      children: [
        { label: 'End Of Season Archive', to: '/shop?deal=true' },
        { label: 'Club Jerseys', to: '/shop?category=Club+Jerseys' },
        { label: 'Retro Jerseys', to: '/shop?category=Retro+Jerseys' },
        { label: 'Home Kits', to: '/shop?category=Home+Kits' }
      ]
    },
    {
      label: 'About Us',
      to: '/about',
      children: [
        { label: 'Our Story', to: '/about#story' },
        { label: 'Our Artists', to: '/about#artists' },
        { label: 'Our Blog', to: '/about#blog' }
      ]
    },
    {
      label: 'Contact',
      to: '/contact'
    }
  ];

  const promoItems = [
    'END OF SEASON SALE — SPECIAL DEALS LIVE NOW',
    `FREE SHIPPING ON ORDERS ABOVE ${formatPrice(freeShippingThreshold, currencySymbol)}`,
    'NEW IN: SEASONAL ARCHIVE DROPS',
    `${brandName.toUpperCase()} — MORE THAN A GAME`
  ];

  return (
    <>
      <div className="sticky top-0 z-40 w-full">
        {/* Pale-green scrolling announcement bar */}
        <div className="overflow-hidden border-b border-[#C3E5D0] bg-[#D7EFE0] py-2 text-[#143D28]">
          <div className="flex w-max animate-marquee whitespace-nowrap">
            {[...promoItems, ...promoItems].map((text, idx) => (
              <span
                key={idx}
                className="mx-7 inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.18em]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#1B4332]" />
                {text}
              </span>
            ))}
          </div>
        </div>

        {/* Clean editorial white navbar */}
        <header
          className={`w-full border-b border-[#E8E8E5] bg-white/95 backdrop-blur-md transition-shadow duration-300 ${
            scrolled ? 'shadow-[0_4px_24px_rgba(0,0,0,0.05)]' : ''
          }`}
        >
          <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-3.5 sm:px-8">
            {/* Left: Mobile toggle + Brand */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                className="flex h-9 w-9 items-center justify-center rounded-full text-[#111111] hover:bg-[#F5F5F3] lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>
              <Link
                to={brandPath('/')}
                className="inline-flex items-center gap-2 text-lg font-extrabold uppercase tracking-[0.22em] text-[#111111] sm:text-xl"
              >
                <span className="h-2 w-2 rounded-full bg-[#1B4332]" />
                {brandName}
              </Link>
            </div>

            {/* Center: Navigation Links with Hover Dropdowns */}
            <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
              {navItems.map((item) => {
                const targetTo = brandPath(item.to);
                const isOpen = openDesktopMenu === item.label;
                const active = location.pathname === targetTo.split('?')[0];

                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => item.children && setOpenDesktopMenu(item.label)}
                    onMouseLeave={() => setOpenDesktopMenu('')}
                  >
                    <NavLink
                      to={targetTo}
                      className={`wh-nav-link inline-flex items-center gap-1 whitespace-nowrap py-1 text-xs font-bold uppercase tracking-[0.15em] transition-colors ${
                        active ? 'active text-[#111111]' : 'text-[#666666] hover:text-[#111111]'
                      }`}
                    >
                      {item.label}
                      {item.children && (
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      )}
                    </NavLink>

                    {/* Dropdown Panel */}
                    <AnimatePresence>
                      {item.children && isOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.16 }}
                          className="absolute left-0 top-full z-50 min-w-[210px] border border-[#E5E5E2] bg-white p-2 shadow-xl"
                        >
                          {item.children.map((sub) => (
                            <Link
                              key={sub.label}
                              to={brandPath(sub.to)}
                              onClick={() => setOpenDesktopMenu('')}
                              className="block px-3.5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#333333] transition-colors hover:bg-[#F5F5F3] hover:text-[#1B4332]"
                            >
                              {sub.label}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </nav>

            {/* Right: Search Pill + Actions */}
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Open search"
                className="flex items-center gap-2 rounded-full border border-[#E5E5E2] bg-[#F7F7F5] px-3 py-1.5 text-xs font-semibold text-[#555555] transition-colors hover:border-[#111111] hover:text-[#111111]"
              >
                <Search className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Search</span>
              </button>

              <Link
                to={brandPath('/wishlist')}
                aria-label="Wishlist"
                className="relative flex h-9 w-9 items-center justify-center rounded-full border border-transparent text-[#111111] transition-colors hover:border-[#E5E5E2] hover:bg-[#F7F7F5]"
              >
                <Heart
                  className={`h-[18px] w-[18px] ${
                    wishlistItems.length > 0 ? 'fill-[#1B4332] text-[#1B4332]' : ''
                  }`}
                />
                {wishlistItems.length > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#1B4332] px-1 text-[10px] font-bold text-white">
                    {wishlistItems.length}
                  </span>
                )}
              </Link>

              <Link
                to={brandPath('/account')}
                aria-label={user ? 'Customer account' : 'Sign in'}
                className="hidden h-9 w-9 items-center justify-center rounded-full border border-transparent text-[#111111] transition-colors hover:border-[#E5E5E2] hover:bg-[#F7F7F5] sm:flex"
              >
                <User className={`h-[18px] w-[18px] ${user ? 'text-[#1B4332]' : ''}`} />
              </Link>

              <button
                type="button"
                onClick={() => setIsDrawerOpen(true)}
                aria-label="Open shopping bag"
                className="relative flex h-9 items-center gap-1.5 rounded-full bg-[#111111] px-3.5 text-xs font-bold text-white transition-colors hover:bg-[#1B4332]"
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Bag</span>
                <span className="rounded-full bg-white/20 px-1.5 py-0.5 text-[10px]">
                  {totalCount}
                </span>
              </button>
            </div>
          </div>
        </header>
      </div>

      {/* Mobile Drawer with Matching Accordion Sub-Menus */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm lg:hidden"
          >
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="flex h-full w-[84%] max-w-sm flex-col justify-between overflow-y-auto bg-white p-6"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#E5E5E3] pb-4">
                  <span className="text-base font-extrabold uppercase tracking-[0.2em] text-[#111111]">
                    {brandName}
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E5E3]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <nav className="mt-6 flex flex-col divide-y divide-[#F0F0EE]" aria-label="Mobile navigation">
                  {navItems.map((item) => {
                    const isExpanded = openMobileGroup === item.label;
                    if (!item.children) {
                      return (
                        <Link
                          key={item.label}
                          to={brandPath(item.to)}
                          className="py-3.5 text-sm font-extrabold uppercase tracking-[0.12em] text-[#111111] hover:text-[#1B4332]"
                        >
                          {item.label}
                        </Link>
                      );
                    }

                    return (
                      <div key={item.label} className="py-2">
                        <button
                          type="button"
                          onClick={() =>
                            setOpenMobileGroup(isExpanded ? '' : item.label)
                          }
                          className="flex w-full items-center justify-between py-2 text-left text-sm font-extrabold uppercase tracking-[0.12em] text-[#111111]"
                        >
                          <span>{item.label}</span>
                          <ChevronDown
                            className={`h-4 w-4 transition-transform ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {isExpanded && (
                          <div className="mb-2 ml-3 flex flex-col gap-2 border-l border-[#E5E5E2] pl-3">
                            <Link
                              to={brandPath(item.to)}
                              className="py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#1B4332]"
                            >
                              View All {item.label}
                            </Link>
                            {item.children.map((sub) => (
                              <Link
                                key={sub.label}
                                to={brandPath(sub.to)}
                                className="py-1 text-xs font-semibold uppercase tracking-[0.1em] text-[#555555] hover:text-[#111111]"
                              >
                                {sub.label}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </nav>
              </div>

              <div className="mt-6 border-t border-[#E5E5E3] pt-5">
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-[0.14em] text-[#666666]">
                  <Link to={brandPath('/account')} className="hover:text-[#111111]">
                    {user ? `Account (${user.name})` : 'Sign In / Register'}
                  </Link>
                  <Link to={brandPath('/wishlist')} className="hover:text-[#111111]">
                    Wishlist ({wishlistItems.length})
                  </Link>
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
