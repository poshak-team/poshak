"use client";

import Link from "next/link";
import { useState } from "react";

const ResetPasswordPage = () => {
  const [showNewPassword, setshowNewPassword] = useState(false);
  const [showConfirmNewPassword, setshowConfirmNewPassword] = useState(false);
  return (
    <div className="flex min-h-screen w-full flex-col items-center bg-[#f8efe6] px-4 py-10 md:pb-10 md:pt-28 ">
      <section className="mx-auto w-full max-w-167.5 bg-[#E5D9CB] px-5 pb-12 pt-10 sm:pb-16 sm:pt-14 dark:bg-[#2A2018] sm:px-8 sm:py-8 md:px-12">
        <h1 className="text-center font-['Playfair_Display'] text-2xl font-normal leading-tight text-black sm:text-[32px] text-[28px] dark:text-[#F3E9DD]">
          Reset Password
        </h1>
        <p className="mb-6 mt-2 text-center font-['Inter'] text-sm leading-[150%] text-[#8D5B2A] sm:mb-9 dark:text-[#D4A373]">
          Create a new password for your account
        </p>

        {/* Password */}
        <label
          htmlFor="password"
          className="mb-1.5 block font-['Inter'] text-xs font-medium text-black"
        >
          Password
        </label>

        <div className="group mb-3 flex h-12 items-center gap-3 rounded-[10px] border border-[#454545] px-4 sm:px-5 transition-colors duration-200 hover:border-[#7b502f] hover:bg-[#7b502f]/5 focus-within:border-[#7b502f] focus-within:bg-[#7b502f]/4 focus-within:ring-2 focus-within:ring-[#7b502f]/30">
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
            type={showNewPassword ? "text" : "password"}
            id="password"
            name="password"
            placeholder="Enter your new Password"
            required
            className="min-w-0 flex-1 border-0 bg-transparent font-['Inter'] text-sm text-black outline-none! ring-0 shadow-none! focus:outline-none! focus-visible:outline-none! placeholder:text-[#454545]"
          />

          <button
            type="button"
            onClick={() => setshowNewPassword(!showNewPassword)}
            aria-label={showNewPassword ? "Hide password" : "Show password"}
            className="shrink-0 cursor-pointer text-[#454545] transition-colors duration-200 hover:text-[#7b502f] outline-none! focus-visible:text-[#7b502f]"
          >
            <svg
              className="size-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
            >
              {showNewPassword ? (
                <>
                  <path d="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                  <path d="M9.9 5.2A11 11 0 0 1 12 5c6.5 0 10 7 10 7a14 14 0 0 1-3.1 3.8M6.2 6.2C3.5 8.1 2 12 2 12s3.5 7 10 7a10 10 0 0 0 4-.8" />
                </>
              ) : (
                <>
                  <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
                  <circle cx="12" cy="12" r="3" />
                </>
              )}
            </svg>
          </button>
        </div>
        <label
          htmlFor="confirmPassword"
          className="mb-1.5 block font-['Inter'] text-xs font-medium text-black"
        >
          Confirm Password
        </label>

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
            type={showConfirmNewPassword ? "text" : "password"}
            id="confirmPassword"
            name="confirmPassword"
            placeholder="Confirm your new password"
            required
            className="min-w-0 flex-1 border-0 bg-transparent font-['Inter'] text-sm text-black outline-none ring-0 shadow-none! focus:outline-none! focus-visible:outline-none! placeholder:text-[#454545]"
          />

          <button
            type="button"
            onClick={() => setshowConfirmNewPassword(!showConfirmNewPassword)}
            aria-label={
              showConfirmNewPassword ? "Hide password" : "Show password"
            }
            className="shrink-0 cursor-pointer text-[#454545] transition-colors duration-200 hover:text-[#7b502f] outline-none! focus-visible:text-[#7b502f]"
          >
            <svg
              className="size-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
            >
              {showConfirmNewPassword ? (
                <>
                  <path d="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                  <path d="M9.9 5.2A11 11 0 0 1 12 5c6.5 0 10 7 10 7a14 14 0 0 1-3.1 3.8M6.2 6.2C3.5 8.1 2 12 2 12s3.5 7 10 7a10 10 0 0 0 4-.8" />
                </>
              ) : (
                <>
                  <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
                  <circle cx="12" cy="12" r="3" />
                </>
              )}
            </svg>
          </button>
        </div>

        <button className="mt-2 h-11 w-full rounded-lg border border-[#6A4426] bg-[#7B502E] font-[Inter] text-sm font-medium text-white transition-colors hover:bg-[#6A4426] dark:border-[#A6733F] dark:bg-[#8B5A2B] dark:hover:bg-[#9C6830]">
          Reset Password
        </button>

        <div className="my-5 flex items-center gap-3 px-2 text-xs text-[#2A2A2A] leading-4.5 before:h-px before:flex-1 before:bg-[#6F5B4B] after:h-px after:flex-1 after:bg-[#6F5B4B] dark:text-[#B8A898] dark:before:bg-[#8A7463] dark:after:bg-[#8A7463]">
          or
        </div>

        <Link
          href="/login"
          className="block text-center text-[15px] font-semibold text-[#8B5A2B] dark:text-[#D4A373]"
        >
          Back to Login
        </Link>

        <p className="mt-5 text-center text-[13px] text-[#2B2118] dark:text-[#F3E9DD]">
          Don&apos;t have an account?{" "}
          <Link
            href="/register"
            className="font-bold text-[#8B5A2B] dark:text-[#D4A373]"
          >
            Sign Up
          </Link>
        </p>
      </section>

      <p className="px-5 py-5 text-center text-[11.5px] text-[#5E5348] dark:text-[#B8A898]">
        By continuing, you agree to our Terms &amp; Conditions and Privacy
        Policy
      </p>
    </div>
  );
};

export default ResetPasswordPage;
