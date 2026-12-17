"use client";

import { useMemo, useState } from "react";
import { CaretIcon } from "./icons";
import { calcTotals, formatPrice } from "./cart";

function OrderItem({ item }) {
  return (
    <li className="flex items-start gap-[11px]">
      <div
        className="h-[30px] w-[28px] shrink-0 rounded-md bg-[#F7F7F7] bg-[length:4px_4px] bg-[image:repeating-conic-gradient(#ECECEC_0_25%,#F9F9F9_0_50%)]"
        aria-hidden="true"
      />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm leading-[17px] text-black">{item.name}</p>
        <p className="text-xs leading-[15px] text-black">Qty: {item.quantity}</p>
      </div>
      <p className="mr-[15px] w-[48px] shrink-0 text-center text-xs leading-[14px] text-black">
        Rs.
        <br />
        {(item.price * item.quantity).toLocaleString("en-IN")}
      </p>
    </li>
  );
}

function PricingRow({ label, value }) {
  return (
    <div className="flex items-center justify-between text-sm leading-8 text-black">
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}

/* Shared order summary card. `shippingCharge` comes from the chosen delivery method. */
export default function OrderSummary({ items, error, shippingCharge, className = "" }) {
  const [open, setOpen] = useState(true);
  const { subtotal, vat, shipping, total } = useMemo(
    () => calcTotals(items, shippingCharge),
    [items, shippingCharge],
  );

  return (
    <aside
      aria-labelledby="order-summary-heading"
      className={`self-start rounded-[15px] bg-[#D9D9D9] p-[15px] pb-[46px] ${className}`}
    >
      <h2 id="order-summary-heading" className="mb-4 pt-[6px] text-xl font-bold leading-7 text-black">
        Order Summary
      </h2>

      {error ? (
        <p role="alert" className="py-6 text-center text-sm text-[#FB0859]">
          {error}
        </p>
      ) : (
        <>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="order-items"
            className="flex w-full items-center justify-between text-xs text-black"
          >
            <span>
              {items.length} {items.length === 1 ? "item" : "items"}
            </span>
            <CaretIcon className={`mr-[3px] h-[5px] w-[8px] transition-transform ${open ? "" : "-rotate-90"}`} />
          </button>

          <ul id="order-items" hidden={!open} className="mt-[22px] flex flex-col gap-[22px]">
            {items.map((item) => (
              <OrderItem key={item.id} item={item} />
            ))}
          </ul>

          <hr className="mb-[10px] mt-[20px] border-t border-[#999999]" />

          <div>
            <PricingRow label="Subtotal" value={formatPrice(subtotal)} />
            <PricingRow label="Vat(13%)" value={formatPrice(vat)} />
            <PricingRow label="Shipping" value={formatPrice(shipping)} />
          </div>

          <hr className="mb-[22px] mt-[10px] border-t border-[#999999]" />

          <div className="flex items-center justify-between text-lg font-bold text-black">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
        </>
      )}
    </aside>
  );
}
