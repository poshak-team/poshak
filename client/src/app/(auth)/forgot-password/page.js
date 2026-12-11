"use client";

import BackButton from "@/app/_components/BackButton";
import Link from "next/link";
import React, { useState } from "react";

const ForgotPasswordPage = () => {
  const [showYourPassword, setShowYourPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <main className=" flex min-h-screen w-full flex-col items-center bg-[#d4cbc5] px-4 py-10 font-['Inter',sans-serif] md:pb-10 md:pt-28">
      {/* Card: 670 x 608 on desktop */}
      <section className="w-full max-w-167.5 border border-[#f5eae6] bg-[#f9f6f0] px-5 pb-10 pt-12 sm:min-h-152 sm:px-18.25">
        <form className="mx-auto w-full max-w-130">
          {/* Header */}
          <div className="flex items-center justify-between">
            <h1 className="font-['Playfair_Display',serif] text-[20px] font-medium leading-[1.4] text-black">
              Change Password
            </h1>
            <BackButton/>
          </div>
          <p className="mt-2 text-[12px] leading-[normal] text-black">
            This will be your new login password.
          </p>

          {/* Your Password */}
          <label
            htmlFor="current-password"
            className="mt-4 block text-[14px] font-medium leading-[1.2] text-black"
          >
            Your Password*
          </label>
          <div className="relative mt-2 h-12 w-full rounded-[10px] border border-[#121212]">
            <input
              type={showYourPassword ? "text" : "password"}
              id="current-password"
              className="h-full w-full rounded-[10px] bg-transparent pl-5 pr-14 text-[14px] outline-none"
            />
            <button
              type="button"
              onClick={() => setShowYourPassword(!showYourPassword)}
              aria-label={showYourPassword ? "Hide password" : "Show password"}
              className={`absolute h-6 w-6 right-6 top-2.5 `}
            >
              <svg
                className="h-6 w-6 "
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
                <circle cx="12" cy="12" r="3" />
                {showYourPassword && <path d="M4 4l16 16" />}
              </svg>
            </button>
          </div>

          <Link
            href={"/reset-password"}
            className="mt-2 inline-block text-[14px] font-medium leading-normal text-[#8d5b2a] underline"
          >
            Reset or create new password
          </Link>

          {/* New Password */}
          <label
            htmlFor="new-password"
            className="mt-4 block text-[14px] font-medium leading-[1.2] text-black"
          >
            New Password*
          </label>
          <div className="relative mt-2 h-12 w-full rounded-[10px] border border-[#121212]">
            <input
              type={showNewPassword ? "text" : "password"}
              id="new-password"
              className="h-full w-full rounded-[10px] bg-transparent pl-5 pr-14 text-[14px] outline-none"
            />
            <button
              type="button"
              onClick={() => setShowNewPassword(!showNewPassword)}
              aria-label={showNewPassword ? "Hide password" : "Show password"}
              className={`absolute h-6 w-6 right-6 top-2.5 `}
            >
              <svg
                className="h-6 w-6 "
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
                <circle cx="12" cy="12" r="3" />
                {showNewPassword && <path d="M4 4l16 16" />}
              </svg>
            </button>
          </div>
          <p className="mt-2 whitespace-pre text-[12px] leading-[normal] text-black">
            {"Minimum  5 characters"}
          </p>

          {/* Confirm New Password */}
          <label
            htmlFor="confirm-password"
            className="mt-4 block text-[14px] font-medium leading-[1.2] text-black"
          >
            Confirm New Password*
          </label>
          <div className="relative mt-2 h-12 w-full rounded-[10px] border border-[#121212]">
            <input
              type={showConfirmPassword ? "text" : "password"}
              id="confirm-password"
              className="h-full w-full rounded-[10px] bg-transparent pl-5 pr-14 text-[14px] outline-none"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              aria-label={
                showConfirmPassword ? "Hide password" : "Show password"
              }
              className="absolute right-6 top-2.5 h-6 w-6"
            >
              <svg
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
                <circle cx="12" cy="12" r="3" />
                {showConfirmPassword && <path d="M4 4l16 16" />}
              </svg>
            </button>
          </div>

          {/* Buttons */}
          <div className="mr-0.5 mt-6 flex justify-end gap-2">
            <Link
              href={"/login"}
              className="flex h-12 w-24 items-center justify-center rounded-[10px] border border-[#3c3c3c] px-3.75 py-2.5 text-[14px] font-medium text-black"
            >
              Cancel
            </Link>
            <button
              type="submit"
              className="flex h-12 w-24 items-center justify-center rounded-[10px] border border-[#3c3c3c] bg-[#8b5b2a] px-3.75 py-2.5 text-[14px] font-medium text-[#fff1f1]"
            >
              Change
            </button>
          </div>

          {/* Don't have an account? */}
          <p className="mt-10 flex flex-wrap items-center justify-center gap-1.75 leading-[normal]">
            <span className="text-[14px] font-normal text-[#3d3d3d]">
              Don’t have an account?
            </span>
            <Link
              href="/register"
              className="text-[18px] font-semibold text-[#8b5b2a]"
            >
              Sign Up
            </Link>
          </p>
        </form>
      </section>

      {/* Terms */}
      <p className="mt-6.5 max-w-99.5 text-center text-[11px] font-normal leading-[normal] text-[#3d3d3d]">
        By continuing, you agree to our Terms &amp; Conditions and Privacy
        Policy
      </p>
    </main>
  );
};

export default ForgotPasswordPage;
