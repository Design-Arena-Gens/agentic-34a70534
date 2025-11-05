'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { getProductBySlug, type Product } from "@/lib/products";

type CartItem = {
  productSlug: string;
  quantity: number;
  color?: string;
  size?: string;
};

type CartItemWithDetails = CartItem & {
  product: Product;
  lineTotal: number;
};

type CartContextValue = {
  items: CartItemWithDetails[];
  addItem: (item: CartItem) => void;
  removeItem: (productSlug: string, variantKey?: string) => void;
  updateQuantity: (
    productSlug: string,
    quantity: number,
    variantKey?: string
  ) => void;
  clearCart: () => void;
  subtotal: number;
  itemCount: number;
  isHydrated: boolean;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);

const STORAGE_KEY = "atelier-cart";

function getVariantKey(item: CartItem) {
  return `${item.productSlug}-${item.color ?? "default"}-${
    item.size ?? "default"
  }`;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [rawItems, setRawItems] = useState<CartItem[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed: CartItem[] = JSON.parse(stored);
        setRawItems(parsed);
      }
    } catch (error) {
      console.warn("Unable to read cart from storage", error);
    } finally {
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(rawItems));
  }, [rawItems, isHydrated]);

  const items = useMemo<CartItemWithDetails[]>(() => {
    return rawItems
      .map((item) => {
        const product = getProductBySlug(item.productSlug);
        if (!product) return null;
        return {
          ...item,
          product,
          lineTotal: product.price * item.quantity,
        };
      })
      .filter((value): value is CartItemWithDetails => Boolean(value));
  }, [rawItems]);

  const addItem = useCallback((item: CartItem) => {
    setRawItems((prev) => {
      const variantKey = getVariantKey(item);
      const existing = prev.find(
        (entry) => getVariantKey(entry) === variantKey
      );
      if (existing) {
        return prev.map((entry) =>
          getVariantKey(entry) === variantKey
            ? { ...entry, quantity: entry.quantity + item.quantity }
            : entry
        );
      }
      return [...prev, item];
    });
  }, []);

  const removeItem = useCallback(
    (productSlug: string, variantKey?: string) => {
      setRawItems((prev) =>
        prev.filter((item) => {
          if (item.productSlug !== productSlug) return true;
          return variantKey ? getVariantKey(item) !== variantKey : false;
        })
      );
    },
    []
  );

  const updateQuantity = useCallback(
    (productSlug: string, quantity: number, variantKey?: string) => {
      if (quantity <= 0) {
        setRawItems((prev) =>
          prev.filter((item) => {
            if (item.productSlug !== productSlug) return true;
            return variantKey ? getVariantKey(item) !== variantKey : false;
          })
        );
        return;
      }
      setRawItems((prev) =>
        prev.map((item) => {
          if (item.productSlug !== productSlug) return item;
          if (variantKey && getVariantKey(item) !== variantKey) return item;
          return { ...item, quantity };
        })
      );
    },
    []
  );

  const clearCart = useCallback(() => setRawItems([]), []);

  const subtotal = items.reduce((total, item) => total + item.lineTotal, 0);
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      subtotal,
      itemCount,
      isHydrated,
    }),
    [
      items,
      subtotal,
      itemCount,
      isHydrated,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
