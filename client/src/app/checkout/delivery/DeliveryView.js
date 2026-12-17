"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowIcon, ShieldCheckIcon, TruckOutlineIcon } from "../_components/icons";
import RadioMark from "../_components/RadioMark";
import OrderSummary from "../_components/OrderSummary";
import { useCart } from "../_components/cart";
import {
  DELIVERY_KEY,
  DELIVERY_OPTIONS,
  getDeliveryOption,
  useStoredDelivery,
} from "../_components/delivery";

/* ------------------------------------------------------------------ */
/* Delivery option card                                                */
/* ------------------------------------------------------------------ */

function DeliveryOption({ option, checked, onChange }) {
  const inputId = `delivery-${option.id}`;

  return (
    <label
      htmlFor={inputId}
      className="flex min-h-[107px] cursor-pointer items-center gap-4 rounded-lg border border-black/[.43] px-4 py-3 transition-colors has-[:checked]:border-black has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-black sm:gap-[15px] sm:pl-[17px] sm:pr-[17px]"
    >
      <input
        id={inputId}
        type="radio"
        name="deliveryMethod"
        value={option.id}
        checked={checked}
        onChange={() => onChange(option.id)}
        className="sr-only"
      />
      <RadioMark checked={checked} />

      <div className="min-w-0 flex-1">
        <p className="text-sm font-bold leading-[18px] text-black">{option.title}</p>
        <p className="mt-[6px] text-sm leading-[18px] text-black">{option.description}</p>
        <ul className="mt-[8px] flex flex-wrap items-center gap-x-[22px] gap-y-2 text-sm text-black">
          <li className="flex items-center gap-[10px]">
            <TruckOutlineIcon className="h-4 w-[22px] shrink-0" />
            {option.feature}
          </li>
          <li className="flex items-center gap-[10px] sm:border-l sm:border-black sm:py-[3px] sm:pl-[24px]">
            <ShieldCheckIcon className="h-[18px] w-[18px] shrink-0" />
            Tracking Available
          </li>
        </ul>
      </div>

      <span className="shrink-0 self-start pt-[22px] text-sm text-black sm:self-center sm:pt-0">
        Rs. {option.price}
      </span>
    </label>
  );
}

/* ------------------------------------------------------------------ */
/* Delivery area notice                                                */
/* ------------------------------------------------------------------ */

function DeliveryNotice() {
  return (
    <div className="flex min-h-[60px] items-center gap-5 rounded-[10px] bg-[#D1D5DB] px-4 py-2 sm:gap-[30px] sm:pl-5">
      <TruckOutlineIcon className="h-[30px] w-10 shrink-0 text-black" />
      <p className="text-xs font-bold leading-5 text-black">
        We deliver across all major locations in Nepal.
        <br />
        Your order will be safely shipped to your provided address.
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Actions                                                             */
/* ------------------------------------------------------------------ */

const actionBtnBase =
  "inline-flex items-center justify-center gap-[10px] whitespace-nowrap text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black";

function DeliveryActions({ onContinue }) {
  return (
    <div className="flex w-full flex-col-reverse gap-2 p-[5px] sm:h-[61px] sm:flex-row sm:items-center sm:justify-between sm:gap-3">
      <Link
        href="/checkout"
        className={`${actionBtnBase} h-[47px] w-full rounded-[10px] bg-white px-[14px] text-black hover:bg-white/80 sm:w-[191px] sm:justify-start`}
      >
        <ArrowIcon direction="left" className="h-[22px] w-[22px] shrink-0" />
        Back to checkout
      </Link>

      {/* Saves the chosen method, then follows the link to the payment step. */}
      <Link
        href="/checkout/payment"
        onClick={onContinue}
        className={`${actionBtnBase} h-[51px] w-full rounded-lg bg-black px-5 text-white hover:bg-black/85 sm:w-[210px] sm:max-w-[60%]`}
      >
        Continue to Payment
        <ArrowIcon className="h-[22px] w-[22px] shrink-0" />
      </Link>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* View                                                                */
/* ------------------------------------------------------------------ */

export default function DeliveryView() {
  const stored = useStoredDelivery();
  const [choice, setChoice] = useState(null); // null = nothing changed yet -> use saved/default
  const selected = choice ?? stored;
  const { items, error } = useCart();

  const handleContinue = () => sessionStorage.setItem(DELIVERY_KEY, selected);

  return (
    <div className="mt-8 grid grid-cols-1 gap-5 lg:mt-[150px] lg:grid-cols-[minmax(0,955fr)_minmax(280px,300fr)] lg:gap-[25px]">
      <section
        aria-label="Delivery options"
        className="self-start rounded-[10px] bg-[#D9D9D9] p-4 sm:px-[25px] sm:pb-[28px] sm:pt-[22px]"
      >
        <div role="radiogroup" aria-label="Delivery method" className="flex flex-col gap-[25px]">
          {DELIVERY_OPTIONS.map((option) => (
            <DeliveryOption
              key={option.id}
              option={option}
              checked={selected === option.id}
              onChange={setChoice}
            />
          ))}
        </div>

        <div className="mt-10">
          <DeliveryNotice />
        </div>

        <div className="mt-10">
          <DeliveryActions onContinue={handleContinue} />
        </div>
      </section>

      <OrderSummary
        items={items}
        error={error}
        shippingCharge={getDeliveryOption(selected).price}
        className="lg:self-stretch"
      />
    </div>
  );
}