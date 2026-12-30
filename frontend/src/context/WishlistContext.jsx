import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { api } from '../services/api';
import { useAuth } from './AuthContext';

const GUEST_WISHLIST_KEY = 'wh_guest_wishlist_v1';
const WishlistContext = createContext(null);

function loadGuestWishlist() {
  try {
    const raw = localStorage.getItem(GUEST_WISHLIST_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function WishlistProvider({ children }) {
  const { user } = useAuth();
  const [items, setItems] = useState(loadGuestWishlist);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!user) {
      setItems(loadGuestWishlist());
      return;
    }

    let active = true;
    setLoading(true);
    api
      .getWishlist()
      .then((res) => {
        if (active) setItems(res.products || []);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [user]);

  useEffect(() => {
    if (!user) {
      try {
        localStorage.setItem(GUEST_WISHLIST_KEY, JSON.stringify(items));
      } catch {
        // Ignore storage quota errors
      }
    }
  }, [items, user]);

  const isInWishlist = useCallback(
    (productId) => items.some((p) => p._id === productId),
    [items]
  );

  const toggleWishlist = useCallback(
    async (product) => {
      if (!product?._id) return;
      const exists = items.some((p) => p._id === product._id);

      if (user) {
        if (exists) {
          const res = await api.removeFromWishlist(product._id);
          setItems(res.products || []);
        } else {
          const res = await api.addToWishlist(product._id);
          setItems(res.products || []);
        }
        return;
      }

      setItems((prev) =>
        exists ? prev.filter((p) => p._id !== product._id) : [product, ...prev]
      );
    },
    [items, user]
  );

  const removeFromWishlist = useCallback(
    async (productId) => {
      if (user) {
        const res = await api.removeFromWishlist(productId);
        setItems(res.products || []);
        return;
      }
      setItems((prev) => prev.filter((p) => p._id !== productId));
    },
    [user]
  );

  return (
    <WishlistContext.Provider
      value={{
        items,
        loading,
        isInWishlist,
        toggleWishlist,
        removeFromWishlist
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  return useContext(WishlistContext);
}
