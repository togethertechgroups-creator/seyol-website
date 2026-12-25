'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { CartItem } from '../types';

interface CartContextType {
  cart: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (item: Omit<CartItem, 'quantity'>, quantity?: number) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, delta: number) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
  discount: number;
  total: number;
  couponCode: string;
  appliedCoupon: string | null;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);

  const parseSafePrice = (val: unknown): number => {
    if (typeof val === 'number' && !Number.isNaN(val) && Number.isFinite(val)) {
      return Math.max(0, val);
    }
    const parsed = Number(String(val ?? '0').replace(/[^\d.]/g, ''));
    return Number.isFinite(parsed) ? Math.max(0, parsed) : 0;
  };

  // Load cart from localStorage on client mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('seyol_cart');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setCart(
            parsed.map((item) => ({
              ...item,
              price: parseSafePrice(item.price),
              currency: item.currency === 'SGD' ? 'SGD' : item.currency === 'INR' ? 'INR' : undefined,
              isDigital: Boolean(item.isDigital),
              quantity: Math.max(1, Number(item.quantity) || 1),
            }))
          );
        }
      }
    } catch (e) {
      console.error('Failed to load cart from storage', e);
    }
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('seyol_cart', JSON.stringify(cart));
    } catch (e) {
      console.error('Failed to save cart to storage', e);
    }
  }, [cart]);

  const openCart = () => setIsOpen(true);
  const closeCart = () => setIsOpen(false);

  const addToCart = (item: Omit<CartItem, 'quantity'>, quantity = 1) => {
    const safeQty = Math.max(1, Number(quantity) || 1);
    const safeItem: Omit<CartItem, 'quantity'> = {
      id: String(item.id || `item-${Date.now()}`),
      title: String(item.title || 'SEYOL Product'),
      price: parseSafePrice(item.price),
      currency: item.currency,
      volumeOrType: String(item.volumeOrType || ''),
      image: String(item.image || '/images/soothing-baby-massage-oil.png'),
      isDigital: Boolean(item.isDigital),
    };

    setCart((prev) => {
      const existing = prev.find((i) => i.id === safeItem.id);
      if (existing) {
        return prev.map((i) =>
          i.id === safeItem.id
            ? {
                ...i,
                price: safeItem.price,
                currency: safeItem.currency || i.currency,
                isDigital: safeItem.isDigital ?? i.isDigital,
                quantity: i.quantity + safeQty,
              }
            : i
        );
      }
      return [...prev, { ...safeItem, quantity: safeQty }];
    });
    setIsOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => {
          if (i.id === id) {
            const newQty = i.quantity + delta;
            return newQty > 0 ? { ...i, quantity: newQty } : null;
          }
          return i;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
  };

  const applyCoupon = (code: string): boolean => {
    const trimmed = code.trim().toUpperCase();
    if (trimmed === 'SEYOL10' || trimmed === 'MOTHERHOOD' || trimmed === 'WELCOME10') {
      setAppliedCoupon(trimmed);
      return true;
    }
    return false;
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
  };

  const roundCurrency = (val: number) => Math.round(val * 100) / 100;
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const paidItemsCount = cart
    .filter((i) => i.price > 0)
    .reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = roundCurrency(
    cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
  );

  // Calculate discounts (bundle discount if 2+ paid items, plus coupon)
  let discount = 0;
  if (paidItemsCount >= 3) {
    discount += roundCurrency(subtotal * 0.15);
  } else if (paidItemsCount >= 2) {
    discount += roundCurrency(subtotal * 0.1);
  }

  if (appliedCoupon) {
    const couponDiscount = roundCurrency((subtotal - discount) * 0.1);
    discount += couponDiscount;
  }

  const total = roundCurrency(Math.max(0, subtotal - discount));

  return (
    <CartContext.Provider
      value={{
        cart,
        isOpen,
        openCart,
        closeCart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        subtotal,
        discount,
        total,
        couponCode,
        appliedCoupon,
        applyCoupon,
        removeCoupon,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
