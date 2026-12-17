"use client";

import { useMemo, useSyncExternalStore } from "react";

export const VAT_RATE = 0.13;
export const CART_KEY = "poshak-cart"; // same cart source as the checkout page

// TODO: remove once the real cart source exists. Used only when no cart is found,
// so the pages can be previewed with the design content.
export const DEMO_CART = [
  { id: 1, name: "Sleeveless Dress", price: 1500, quantity: 1 },
  { id: 2, name: "Casual Dress", price: 1200, quantity: 2 },
  { id: 3, name: "Men’s Wear", price: 1000, quantity: 3 },
];

export const formatPrice = (n) => `Rs. ${Math.round(n).toLocaleString("en-IN")}`;

export function calcTotals(items, shippingCharge) {
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const vat = Math.round(subtotal * VAT_RATE);
  const shipping = subtotal === 0 ? 0 : shippingCharge;
  return { subtotal, vat, shipping, total: subtotal + vat + shipping };
}

/* Browser storage is read through useSyncExternalStore so SSR/hydration stay safe. */
export const subscribeToStorage = (cb) => {
  window.addEventListener("storage", cb);
  return () => window.removeEventListener("storage", cb);
};
const readCart = () => window.localStorage.getItem(CART_KEY) ?? "";
const readServer = () => "";

export function useCart() {
  const raw = useSyncExternalStore(subscribeToStorage, readCart, readServer);

  return useMemo(() => {
    try {
      const cart = raw ? JSON.parse(raw) : null;
      return { items: Array.isArray(cart) && cart.length ? cart : DEMO_CART, error: "" };
    } catch {
      return { items: [], error: "We couldn’t load your cart. Please go back and try again." };
    }
  }, [raw]);
}
