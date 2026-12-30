import { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react';

const CART_STORAGE_KEY = 'wh_cart_v1';
const CartContext = createContext(null);

function loadInitialCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadInitialCart);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items]);

  const addItem = useCallback((product, size, quantity = 1) => {
    if (!product || !size) return { ok: false, message: 'Please select a size.' };

    const maxStock = Number(product.stock?.[size] ?? 0);
    if (maxStock <= 0) {
      return { ok: false, message: `Size ${size} is currently out of stock.` };
    }

    let result = { ok: true };
    setItems((prev) => {
      const idx = prev.findIndex(
        (item) => item.productId === product._id && item.size === size
      );

      if (idx > -1) {
        const currentQty = prev[idx].quantity;
        const nextQty = currentQty + quantity;
        if (nextQty > maxStock) {
          result = {
            ok: false,
            message: `Only ${maxStock} unit(s) available in size ${size}.`
          };
          return prev;
        }
        const updated = [...prev];
        updated[idx] = { ...updated[idx], quantity: nextQty, maxStock };
        return updated;
      }

      if (quantity > maxStock) {
        result = {
          ok: false,
          message: `Only ${maxStock} unit(s) available in size ${size}.`
        };
        return prev;
      }

      return [
        ...prev,
        {
          productId: product._id,
          slug: product.slug,
          name: product.name,
          price: product.price,
          category: product.category,
          image: product.images?.[0] || '/images/products/jersey-01.svg',
          size,
          quantity,
          maxStock
        }
      ];
    });

    if (result.ok) {
      setIsDrawerOpen(true);
    }
    return result;
  }, []);

  const updateQuantity = useCallback((productId, size, quantity) => {
    const qty = Number(quantity);
    if (qty <= 0) {
      setItems((prev) =>
        prev.filter((item) => !(item.productId === productId && item.size === size))
      );
      return;
    }

    setItems((prev) =>
      prev.map((item) => {
        if (item.productId === productId && item.size === size) {
          const clamped = item.maxStock ? Math.min(qty, item.maxStock) : qty;
          return { ...item, quantity: clamped };
        }
        return item;
      })
    );
  }, []);

  const removeItem = useCallback((productId, size) => {
    setItems((prev) =>
      prev.filter((item) => !(item.productId === productId && item.size === size))
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  return (
    <CartContext.Provider
      value={{
        items,
        totalCount,
        subtotal,
        isDrawerOpen,
        setIsDrawerOpen,
        addItem,
        updateQuantity,
        removeItem,
        clearCart
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
