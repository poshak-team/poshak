"use client";

import { useState } from "react";
import Link from "next/link";

export default function RegisterCard() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <div
      className="
      box-border
      mx-auto
      mt-0.5
      w-full
      max-w-167.5
      min-w-0
      border border-[#C8C8C8]
      bg-[#E5D9CB]
      px-4 py-6
      sm:px-8 sm:py-8
      lg:px-12 lg:py-8
    "
    >
      <div className="mx-auto flex w-full min-w-0 flex-col">
        {/* Heading */}
        <h1
          className="text-center font-['Playfair_Display']
          text-2xl sm:text-[32px] font-normal leading-tight text-black"
        >
          Create Your Account
        </h1>

        <p
          className="mt-1 mb-3 text-center font-['Playfair_Display']
          text-xs sm:text-sm leading-[150%] text-[#8D5B2A]"
        >
          Join Poshak and start shopping your favourites
        </p>

        <form action="#" method="post" className="w-full">
          {/* Full Name */}
          <label
            htmlFor="name"
            className="mb-1.5 block font-['Inter'] text-xs font-medium text-black"
          >
            Full Name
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
              <path d="M4 18C4 15.8 5.8 14 8 14h8c2.2 0 4 1.8 4 4v1H4v-1Z" />
              <circle cx="12" cy="7" r="3" />
            </svg>

            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter your full name"
              autoComplete="name"
              required
              className="min-w-0 flex-1 border-0 bg-transparent font-['Inter'] text-sm text-black outline-none! ring-0 shadow-none! focus:outline-none! focus-visible:outline-none! placeholder:text-[#454545]"
            />
          </div>

          {/* Email */}
          <label
            htmlFor="email"
            className="mb-1.5 block font-['Inter'] text-xs font-medium text-black"
          >
            Email Address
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
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>

            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              autoComplete="email"
              required
              className="min-w-0 flex-1 border-0 bg-transparent font-['Inter'] text-sm text-black outline-none! ring-0 shadow-none! focus:outline-none! focus-visible:outline-none! placeholder:text-[#454545]"
            />
          </div>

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
              type={showPassword ? "text" : "password"}
              id="password"
              name="password"
              placeholder="Create a Password"
              required
              className="min-w-0 flex-1 border-0 bg-transparent font-['Inter'] text-sm text-black outline-none! ring-0 shadow-none! focus:outline-none! focus-visible:outline-none! placeholder:text-[#454545]"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="shrink-0 cursor-pointer text-[#454545] transition-colors duration-200 hover:text-[#7b502f] outline-none! focus-visible:text-[#7b502f]"
            >
              <svg
                className="size-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
              >
                {showPassword ? (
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

          {/* Confirm Password */}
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
              type={showConfirmPassword ? "text" : "password"}
              id="confirmPassword"
              name="confirmPassword"
              placeholder="Confirm your password"
              autoComplete="new-password"
              required
              className="min-w-0 flex-1 border-0 bg-transparent font-['Inter'] text-sm text-black outline-none ring-0 shadow-none! focus:outline-none! focus-visible:outline-none! placeholder:text-[#454545]"
            />

            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              aria-label={
                showConfirmPassword ? "Hide password" : "Show password"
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
                {showConfirmPassword ? (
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

          {/* Terms */}
          <div className="mb-4 flex items-center justify-center gap-2">
            <input
              type="checkbox"
              id="terms"
              name="terms"
              required
              className="size-4 shrink-0 cursor-pointer accent-[#7B502E]"
            />

            <label
              htmlFor="terms"
              className="cursor-pointer font-['Inter'] text-[10px]
                sm:text-xs text-[#8D5B2A]"
            >
              I agree to the Terms & Conditions and Privacy Policy
            </label>
          </div>

          {/* Create Account */}
          <button
            type="submit"
            className="h-11 w-full cursor-pointer rounded-lg bg-[#7B502E]
              font-['Inter'] text-xs font-medium text-white
              transition-opacity hover:opacity-90 sm:h-12 sm:text-sm"
          >
            Create Account
          </button>
        </form>

        {/* Divider */}
        <div
          className="my-4 flex items-center gap-3 font-['Inter']
          text-xs leading-5 text-[#2A2A2A]"
        >
          <span className="h-px flex-1 bg-[#77716B]" />
          <span className="shrink-0">or continue with</span>
          <span className="h-px flex-1 bg-[#77716B]" />
        </div>

        {/* Social Login */}
        <div className="grid w-full min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
          {/* Google */}
          <button
            type="button"
            className="flex min-h-12 min-w-0 w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-gray-700 px-2 py-4 font-['Inter'] text-sm font-semibold text-black transition-colors hover:bg-[#ddcfc0] sm:px-3"
          >
            <svg
              className="size-5 shrink-0"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>

            <span className="whitespace-nowrap text-xs sm:text-sm">
              Continue with Google
            </span>
          </button>

          {/* Facebook */}
          <button
            type="button"
            className="flex min-h-12 min-w-0 w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-gray-700 px-2 py-3 font-['Inter'] text-sm font-semibold text-black transition-colors hover:bg-[#ddcfc0] sm:px-3"
          >
            <svg
              className="size-5 shrink-0"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                fill="#1877F2"
                d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073c0 6.019 4.388 11.003 10.125 11.854v-8.385H7.078v-3.469h3.047V9.428c0-3.02 1.792-4.687 4.533-4.687 1.312 0 2.686.235 2.686.235v2.953h-1.513c-1.491 0-1.956.93-1.956 1.885v2.259h3.328l-.532 3.469h-2.796v8.385C19.612 23.076 24 18.092 24 12.073z"
              />
            </svg>

            <span className="whitespace-nowrap text-xs sm:text-sm">
              Continue with Facebook
            </span>
          </button>
        </div>

        {/* Login Link */}
        <p
          className="pt-4 text-center font-['Inter']
          text-xs text-[#3D3D3D]"
        >
          Already have an Account ?
          <Link
            href="/login"
            className="ml-1 font-semibold text-[#8D5B2A] hover:underline"
          >
            {" "}
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
