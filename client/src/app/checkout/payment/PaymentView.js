"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowIcon, CloseIcon, ShieldCheckIcon, WarningIcon } from "../_components/icons";
import RadioMark from "../_components/RadioMark";
import OrderSummary from "../_components/OrderSummary";
import { useCart } from "../_components/cart";
import { getDeliveryOption, useStoredDelivery } from "../_components/delivery";

const PAYMENT_KEY = "poshak-payment-method";

const PAYMENT_OPTIONS = [
  { id: "esewa", label: "eSewa", logo: "/payment/esewa.png" },
  { id: "khalti", label: "Khalti", logo: "/payment/khalti.png" },
  { id: "fonepay", label: "Fonepay", logo: "/payment/fonepay.png" },
  { id: "cod", label: "Cash on Delivery", logo: null },
];

/* ------------------------------------------------------------------ */
/* Icons used only on the payment step                                 */
/* ------------------------------------------------------------------ */

function PaymentHeaderIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <path
        d="M9 5H7.5A3.5 3.5 0 0 0 4 8.5v20A3.5 3.5 0 0 0 7.5 32H10M23 5h1.5A3.5 3.5 0 0 1 28 8.5V12"
        stroke="#000"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <rect x="10" y="1.5" width="12" height="6" rx="3" stroke="#000" strokeWidth="2" />
      <rect x="9" y="13" width="22" height="19" rx="4.5" fill="#000" />
      <rect x="13" y="18.5" width="14" height="3" rx="1.5" fill="#F8F5F0" />
      <rect x="13" y="24.5" width="14" height="3" rx="1.5" fill="#F8F5F0" />
    </svg>
  );
}

function CashIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 44 32" fill="none" aria-hidden="true" className={className}>
      <circle cx="9.5" cy="6.5" r="4.6" stroke="#000" strokeWidth="2.6" />
      <path d="M0 32v-5.5C0 23.6 2.6 22 5.2 22h8.6c2.6 0 5.2 1.6 5.2 4.5V32H0Z" fill="#000" />
      <rect x="22" y="0" width="22" height="32" fill="#000" />
      <rect x="25.5" y="4" width="15" height="24" rx="2" fill="#D1D5DB" />
      <circle cx="33" cy="16" r="5" fill="#000" />
      <circle cx="33" cy="16" r="1.6" fill="#D1D5DB" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Cancelled banner (only on /checkout/payment/cancelled)              */
/* ------------------------------------------------------------------ */

function CancelledBanner({ onDismiss }) {
  return (
    <div
      role="alert"
      className="flex min-h-[74px] items-center gap-4 rounded-[15px] border border-black/55 bg-[#D9D9D9] px-4 py-3 sm:gap-[34px] sm:pl-[22px] sm:pr-[22px]"
    >
      <WarningIcon className="h-8 w-8 shrink-0 text-black" />
      <p className="min-w-0 flex-1 text-sm font-bold leading-5 text-[#F2292C]">
        Payment was cancelled. Your order has not been placed yet.
      </p>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss message"
        className="shrink-0 rounded p-1 text-black hover:bg-black/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
      >
        <CloseIcon className="h-7 w-7" />
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Payment method selection                                            */
/* ------------------------------------------------------------------ */

function PaymentOption({ option, checked, onChange }) {
  const inputId = `payment-${option.id}`;

  return (
    <label
      htmlFor={inputId}
      className="flex min-h-[86px] cursor-pointer items-center gap-3 rounded-lg border border-black/45 bg-[#D1D5DB] px-4 py-3 transition-colors has-[:checked]:border-black has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-black sm:gap-[29px] sm:pl-[22px] sm:pr-5"
    >
      <input
        id={inputId}
        type="radio"
        name="paymentMethod"
        value={option.id}
        checked={checked}
        onChange={() => onChange(option.id)}
        className="sr-only"
      />
      <RadioMark checked={checked} />

      <span className="flex min-w-0 items-center gap-3 sm:gap-[27px]">
        {option.logo ? (
          <Image
            src={option.logo}
            alt=""
            width={44}
            height={44}
            className="h-11 w-11 shrink-0 bg-white object-contain"
          />
        ) : (
          <CashIcon className="h-8 w-11 shrink-0" />
        )}
        <span className="text-base font-normal text-black">{option.label}</span>
      </span>
    </label>
  );
}

function PaymentSecurityNotice() {
  return (
    <div className="flex min-h-[84px] items-center gap-4 rounded-[10px] bg-[#D1D5DB] px-4 py-3 sm:gap-9 sm:pl-[26px] sm:pr-5">
      <ShieldCheckIcon className="h-6 w-6 shrink-0 text-black sm:h-[30px] sm:w-[30px]" />
      <div className="min-w-0 text-[13px] font-bold leading-[22px] text-black sm:text-sm">
        <p>Your Payment is Secure</p>
        <p>We use trusted and encrypted payment gateways to ensure your information is safe.</p>
      </div>
    </div>
  );
}

const actionBtnBase =
  "inline-flex items-center justify-center gap-[10px] whitespace-nowrap text-[13px] font-bold sm:text-sm";

function PaymentActions({ onContinue }) {
  return (
    <div className="flex w-full flex-col-reverse gap-2 bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
      <Link
        href="/checkout/delivery"
        className={`${actionBtnBase} h-[47px] w-full rounded-[10px] px-[14px] text-black hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black sm:w-[191px] sm:justify-start`}
      >
        <ArrowIcon direction="left" className="h-[22px] w-[22px] shrink-0" />
        Back to Delivery
      </Link>

      <button
        type="button"
        onClick={onContinue}
        className={`${actionBtnBase} h-[51px] w-full rounded-lg bg-black px-5 text-white hover:bg-black/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black sm:w-[267px] sm:max-w-[60%]`}
      >
        Continue to Payment Gateway
        <ArrowIcon className="h-[22px] w-[22px] shrink-0" />
      </button>
    </div>
  );
}

function PaymentMethodSection({ selected, onSelect, onContinue, notice }) {
  return (
    <section
      aria-labelledby="payment-heading"
      className="self-start rounded-lg border border-black/40 bg-[#F8F5F0] p-4 pb-6 sm:p-[21px] sm:pb-10"
    >
      <div className="flex min-h-[44px] items-center gap-[22px]">
        <PaymentHeaderIcon className="h-8 w-8 shrink-0" />
        <h1 id="payment-heading" className="text-base font-bold leading-6 text-black sm:text-xl">
          Choose a payment option that works best for you.
        </h1>
      </div>

      <div role="radiogroup" aria-labelledby="payment-heading" className="mt-6 flex flex-col gap-[19px] sm:mt-12">
        {PAYMENT_OPTIONS.map((option) => (
          <PaymentOption key={option.id} option={option} checked={selected === option.id} onChange={onSelect} />
        ))}
      </div>

      <div className="mt-[16px]">
        <PaymentSecurityNotice />
      </div>

      <div className="mt-[19px]">
        <PaymentActions onContinue={onContinue} />
      </div>

      {notice && (
        <p role="status" className="mt-3 text-sm text-black">
          {notice}
        </p>
      )}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* View (shared by /checkout/payment and /checkout/payment/cancelled)  */
/* ------------------------------------------------------------------ */

export default function PaymentView({ cancelled = false }) {
  const [selected, setSelected] = useState("esewa"); // default matches the design
  const [notice, setNotice] = useState("");
  const [bannerOpen, setBannerOpen] = useState(true);

  const { items, error } = useCart();
  const delivery = getDeliveryOption(useStoredDelivery());

  const showBanner = cancelled && bannerOpen;

  const handleContinue = () => {
    // No payment integration exists yet: only remember the chosen method.
    sessionStorage.setItem(PAYMENT_KEY, selected);
    const label = PAYMENT_OPTIONS.find((o) => o.id === selected)?.label;
    setNotice(`${label} selected. The payment gateway is not connected yet, so no payment was started.`);
  };

  const handleSelect = (id) => {
    setSelected(id);
    setNotice("");
  };

  /* The cancelled design uses the checkout grid (846/414, 20px gap); the normal payment design is 847/357 with a 74px gap. */
  const gridClasses = cancelled
    ? "lg:grid-cols-[minmax(0,846fr)_minmax(300px,414fr)] lg:gap-5"
    : "lg:grid-cols-[minmax(0,847fr)_minmax(300px,357fr)] lg:gap-8 xl:gap-[74px]";

  return (
    <>
      {showBanner && (
        <div className="mt-6 lg:mt-[79px]">
          <CancelledBanner onDismiss={() => setBannerOpen(false)} />
        </div>
      )}

      <div
        className={`mt-6 grid grid-cols-1 gap-5 ${gridClasses} ${showBanner ? "lg:mt-[136px]" : "lg:mt-[120px]"}`}
      >
        <PaymentMethodSection
          selected={selected}
          onSelect={handleSelect}
          onContinue={handleContinue}
          notice={notice}
        />
        <OrderSummary
          items={items}
          error={error}
          shippingCharge={delivery.price}
          className={cancelled ? "lg:mt-[110px]" : "lg:mt-[86px]"}
        />
      </div>
    </>
  );
}