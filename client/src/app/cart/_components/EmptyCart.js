"use client";

import Link from "next/link";
import React from "react";

const EmptyCartState = () => {
  return (
    <>
      {/* Empty state card: ~600 x 370 on desktop */}
      <section className="mx-auto mt-13 flex min-h-92.5 w-full max-w-150 flex-col items-center justify-center bg-[#e5d9cb] px-6 py-10 text-center dark:bg-[#3a2f26]">
        <svg
          className="h-12.5 w-12.5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M2.5 4h2.2l2.4 11.5h10.6L20 7H6" />
          <path d="M8 10h10" />
          <circle cx="9" cy="19" r="1.4" />
          <circle cx="17" cy="19" r="1.4" />
        </svg>

        <h1 className="mt-6 text-[20px] font-medium leading-[1.3] sm:text-[22px]">
          Your Cart is Empty!
        </h1>

        <p className="mt-8 max-w-65 text-[15px] leading-[1.4] sm:text-[16px]">
          You haven’t added anything to your cart yet.
        </p>

        <Link
          href="/categories"
          className="mt-9 inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#7b502e] px-6 text-[14px] font-bold text-white hover:opacity-90"
        >
          Continue Browsing
          <svg
            className="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </Link>
      </section>
    </>
  );
};

export default EmptyCartState;
