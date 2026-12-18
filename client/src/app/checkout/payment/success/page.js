import React from "react";

import Link from "next/link";

const OrderItems = [
  [
    { name: "ORDER 1", price: "Nrs. 3,000" },
    { name: "ORDER 1", price: "Nrs. 3,000" },
    { name: "ORDER 1", price: "Nrs. 3,000" },
  ],
  [
    { name: "ORDER 1", price: "Nrs. 3,000" },
    { name: "ORDER 1", price: "Nrs. 3,000" },
    { name: "ORDER 1", price: "Nrs. 3,000" },
  ],
];

const OrderSuccessPage = () => {
  return (
    <main className="min-h-[calc(100dvh-64px)] w-full bg-[#f9f6f1] px-4 pb-10 my-8 pt-7.25 font-['Inter',sans-serif] text-black dark:bg-[#1a1613] dark:text-[#f2ebe3] md:px-6">
      <div className="mx-auto w-full max-w-7xl">
        {/* Breadcrumb */}
        <p className="text-[15px] leading-normal sm:text-[17px]">
          <Link href="/" className="hover:underline">
            Home
          </Link>{" "}
          / <span className="font-bold">Order Confirmation</span>
        </p>

        {/* Success message */}
        <div className="mt-3 flex flex-col items-center text-center sm:mt-8">
          <div className="flex h-11 w-11 items-center justify-center rounded-sm bg-black text-white dark:bg-[#f2ebe3] dark:text-[#1a1613]">
            <svg
              className="h-8 w-8"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </div>

          <h1 className=" text-[20px] font-semibold leading-[1.3] sm:text-[26px]">
            Congratulations
          </h1>
          <p className="mt-2 text-[13px] leading-[1.8] sm:text-[14px]">
            Thank you for shopping with Poshaak.
            <br />
            Your order has been placed Successfully!
          </p>
        </div>

        {/* Order overview card: ~630px wide on desktop */}
        <section className="mx-auto mt-5 w-full max-w-157.5 rounded-xl bg-[#e5d9cb] px-5 py-7 dark:bg-[#3a2f26] sm:px-6.5">
          <div className="flex items-center justify-between">
            <h2 className="text-[15px] font-normal uppercase sm:text-[17px]">
              Order Overview
            </h2>
            <span className="text-[12px] sm:text-[13px]">#ORD-94281</span>
          </div>

          {OrderItems.map((group, g) => (
            <div
              key={g}
              className={`flex flex-col gap-3.5 ${
                g === 0
                  ? "mt-7"
                  : "mt-6 border-t border-[#000000] border-solid pt-6 dark:border-white/50"
              }`}
            >
              {group.map((row, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between text-[12px] leading-none"
                >
                  <span>{row.name}</span>
                  <span className="font-medium">{row.price}</span>
                </div>
              ))}
            </div>
          ))}

          <div className="mt-6 flex items-center justify-between border-t border-black/70 pt-6 dark:border-white/50">
            <span className="text-[15px] sm:text-[16px]">Total Amount</span>
            <span className="text-[16px] font-bold sm:text-[17px]">
              Nrs. 3,000
            </span>
          </div>
        </section>

        {/* Actions */}
        <div className="mt-4 flex items-center justify-center gap-6">
          <Link
            href={"/categories"}
            className="flex h-9.25 w-57.5 items-center justify-center rounded-lg bg-[#7b502e] text-[13px] font-bold text-white hover:opacity-90"
          >
            Continue Shopping
          </Link>
          <button
            type="button"
            aria-label="Download receipt"
            className="hover:opacity-70 cursor-pointer"
          >
            <svg
              className="h-6 w-6 stroke-black dark:stroke-[#f2ebe3]"
              viewBox="0 0 24 24"
              fill="none"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4" />
            </svg>
          </button>
        </div>

        {/* Info row */}
        <div className="mt-6 flex flex-col items-center justify-center gap-4 text-[12px] sm:flex-row sm:gap-16">
          <div className="flex items-center gap-4">
            <svg
              className="h-6 w-6 shrink-0 stroke-black dark:stroke-[#f2ebe3]"
              viewBox="0 0 24 24"
              fill="none"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3.5 6.5 8.5 7 8.5-7" />
            </svg>
            <span>Confirmation sent to email</span>
          </div>
          <div className="flex items-center gap-4">
            <svg
              className="h-6 w-6 shrink-0 stroke-black dark:stroke-[#f2ebe3]"
              viewBox="0 0 24 24"
              fill="none"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 6h11v10H3zM14 9h4l3 3v4h-7" />
              <circle cx="7" cy="17.5" r="1.7" />
              <circle cx="17" cy="17.5" r="1.7" />
            </svg>
            <span>Estimated delivery in 2-3 days</span>
          </div>
        </div>
      </div>
    </main>
  );
};

export default OrderSuccessPage;
