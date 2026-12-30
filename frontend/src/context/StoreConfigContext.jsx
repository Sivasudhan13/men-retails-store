import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import { api } from '../services/api';

const RESERVED_SEGMENTS = new Set([
  '',
  'shop',
  'product',
  'cart',
  'checkout',
  'wishlist',
  'about',
  'contact',
  'account'
]);

const DEFAULT_CONFIG = {
  brandSlug: '',
  brandName: 'WHITE HOUSE',
  tagline: 'More Than A Game.',
  niche: 'jerseys',
  currencyCode: 'INR',
  currencySymbol: '₹',
  shippingCharge: 0,
  freeShippingThreshold: 2999,
  onlinePaymentsEnabled: false,
  whatsappOrderNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '919876543210',
  contactEmail: import.meta.env.VITE_CONTACT_EMAIL || 'concierge@whitehouse.example',
  instagramHandle: '@white_house._',
  instagramUrl: import.meta.env.VITE_INSTAGRAM_URL || 'https://www.instagram.com/white_house._/',
  address: 'Online Studio & Dispatch',
  location: 'India'
};

const StoreConfigContext = createContext({
  ...DEFAULT_CONFIG,
  brandPath: (p) => p
});

function extractBrandSlug(pathname) {
  const firstSegment = pathname.split('/').filter(Boolean)[0] || '';
  if (RESERVED_SEGMENTS.has(firstSegment.toLowerCase())) {
    return '';
  }
  return firstSegment.toLowerCase();
}

export function StoreConfigProvider({ children }) {
  const { pathname } = useLocation();
  const detectedSlug = extractBrandSlug(pathname);
  const [baseConfig, setBaseConfig] = useState(DEFAULT_CONFIG);
  const [brandOverride, setBrandOverride] = useState(null);

  useEffect(() => {
    let active = true;
    api
      .getConfig()
      .then((res) => {
        if (active && res?.config) {
          setBaseConfig((prev) => ({ ...prev, ...res.config }));
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!detectedSlug) {
      setBrandOverride(null);
      return;
    }

    let active = true;
    api
      .getBrandBySlug(detectedSlug)
      .then((res) => {
        if (active && res?.brand) {
          setBrandOverride(res.brand);
        }
      })
      .catch(() => {
        if (active) setBrandOverride(null);
      });

    return () => {
      active = false;
    };
  }, [detectedSlug]);

  const merged = {
    ...baseConfig,
    ...(brandOverride
      ? {
          brandSlug: brandOverride.slug,
          brandName: brandOverride.brandName || baseConfig.brandName,
          tagline: brandOverride.tagline || baseConfig.tagline,
          niche: brandOverride.niche || 'jerseys',
          instagramHandle: brandOverride.instagramHandle || baseConfig.instagramHandle,
          instagramUrl: brandOverride.instagramUrl || baseConfig.instagramUrl,
          whatsappOrderNumber: brandOverride.phone || baseConfig.whatsappOrderNumber,
          contactEmail: brandOverride.email || baseConfig.contactEmail,
          address: brandOverride.address || baseConfig.address,
          location: brandOverride.location || baseConfig.location
        }
      : { brandSlug: '' })
  };

  useEffect(() => {
    document.title = `${merged.brandName} — ${merged.tagline}`;
  }, [merged.brandName, merged.tagline]);

  const brandPath = useCallback(
    (targetPath = '/') => {
      if (!detectedSlug) return targetPath;
      if (targetPath === '/') return `/${detectedSlug}`;
      return `/${detectedSlug}${targetPath.startsWith('/') ? targetPath : `/${targetPath}`}`;
    },
    [detectedSlug]
  );

  return (
    <StoreConfigContext.Provider value={{ ...merged, brandPath }}>
      {children}
    </StoreConfigContext.Provider>
  );
}

export function useStoreConfig() {
  return useContext(StoreConfigContext);
}
