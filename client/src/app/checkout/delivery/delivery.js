"use client";

import { useSyncExternalStore } from "react";
import { subscribeToStorage } from "./cart";

export const DELIVERY_KEY = "poshak-delivery-method";

export const DELIVERY_OPTIONS = [
  {
    id: "standard",
    title: "Standard Delivery",
    description: "Delivered within 3-5 business days.",
    feature: "Nationwide Delivery",
    price: 100,
  },
  {
    id: "express",
    title: "Express Delivery",
    description: "Delivered within 1-2 business days.",
    feature: "Priority Shipping",
    price: 300,
  },
];

const readStored = () => window.sessionStorage.getItem(DELIVERY_KEY) ?? "";
const readServer = () => "";

/* Delivery option chosen on the delivery step (defaults to standard). */
export function useStoredDelivery() {
  const stored = useSyncExternalStore(subscribeToStorage, readStored, readServer);
  return DELIVERY_OPTIONS.some((o) => o.id === stored) ? stored : DELIVERY_OPTIONS[0].id;
}

export const getDeliveryOption = (id) => DELIVERY_OPTIONS.find((o) => o.id === id) ?? DELIVERY_OPTIONS[0];