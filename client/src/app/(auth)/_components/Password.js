"use client";

import React, { useState } from "react";

const Password = (props) => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="group mb-4 flex h-12 items-center gap-3 rounded-[10px] border border-[#454545] px-4 sm:px-5 transition-colors duration-200 hover:border-[#7b502f] hover:bg-[#7b502f]/5 focus-within:border-[#7b502f] focus-within:bg-[#7b502f]/4 focus-within:ring-2 focus-within:ring-[#7b502f]/30">
      <svg
        className="size-5 shrink-0 text-[#454545] transition-colors duration-200 group-hover:text-[#7b502f] group-focus-within:text-[#7b502f]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        aria-hidden="true"
      >
        <rect x="5" y="10" width="14" height="11" rx="2" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3" />
      </svg>

      <input
        type={isVisible ? "text" : "password"}
        id="password"
        placeholder="Enter your Password"
        required
        className="min-w-0 flex-1 border-0 bg-transparent font-['Inter'] text-sm text-black outline-none! ring-0 shadow-none! focus:outline-none! focus-visible:outline-none! placeholder:text-[#454545]"
        {...props}
      />

      <button
        type="button"
        aria-label={isVisible ? "Hide password" : "Show password"}
        onClick={() => setIsVisible(!isVisible)}
        className="shrink-0 cursor-pointer"
      >
        {isVisible ? (
          <svg
            className="size-5 shrink-0 text-[#454545] transition-colors duration-200 group-hover:text-[#7b502f] group-focus-within:text-[#7b502f]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
            <circle cx={12} cy={12} r={3} />
          </svg>
        ) : (
          <svg
            className="size-5 shrink-0 text-[#454545] transition-colors duration-200 group-hover:text-[#7b502f] group-focus-within:text-[#7b502f]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
            <path d="M1 1l22 22" />
          </svg>
        )}
      </button>
    </div>
  );
};

export default Password;
