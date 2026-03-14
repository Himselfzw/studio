
'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  quantity: number;
}

interface LocationData {
  ip: string;
  city: string;
  country: string;
}

interface CartContextType {
  items: CartItem[];
  addToCart: (item: Omit<CartItem, 'quantity'>) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, delta: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  clientLocation: LocationData | null;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  const [clientLocation, setClientLocation] = useState<LocationData | null>(null);

  // Fetch client location for network identity binding
  useEffect(() => {
    fetch('https://ipapi.co/json/')
      .then(res => res.json())
      .then(data => {
        setClientLocation({
          ip: data.ip || '0.0.0.0',
          city: data.city || 'Unknown City',
          country: data.country_name || 'Unknown Country'
        });
      })
      .catch(() => {
        setClientLocation({
          ip: '0.0.0.0',
          city: 'Unknown City',
          country: 'Unknown Country'
        });
      });
  }, []);

  // Persistence logic - hydration safe and network bound
  useEffect(() => {
    const savedCart = localStorage.getItem('yaso-cart');
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart);
        setItems(parsedCart);
      } catch (e) {
        console.error('Failed to parse cart', e);
      }
    }
    setIsInitialized(true);
  }, []);

  // Exclusive Network Binding Logic
  useEffect(() => {
    if (isInitialized && clientLocation && clientLocation.ip !== '0.0.0.0') {
      const storedIp = localStorage.getItem('yaso-cart-ip');
      if (storedIp && storedIp !== clientLocation.ip) {
        setItems([]);
        localStorage.setItem('yaso-cart-ip', clientLocation.ip);
      } else if (!storedIp) {
        localStorage.setItem('yaso-cart-ip', clientLocation.ip);
      }
    }
  }, [clientLocation, isInitialized]);

  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem('yaso-cart', JSON.stringify(items));
    }
  }, [items, isInitialized]);

  const addToCart = (product: Omit<CartItem, 'quantity'>) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const newQty = Math.max(1, item.quantity + delta);
          return { ...item, quantity: newQty };
        }
        return item;
      })
    );
  };

  const clearCart = () => setItems([]);

  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
        isCartOpen,
        setIsCartOpen,
        clientLocation
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
