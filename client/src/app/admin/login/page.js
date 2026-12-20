"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useForm } from "react-hook-form";

export default function AdminLoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const { register, handleSubmit } = useForm();

  function submitForm(data) {
    // admin login API here
  }

  return (
    <main className="flex items-center justify-center bg-[#F9F6F1] p-4 font-['Inter',sans-serif] sm:p-6 lg:min-h-screen">
      <div className="grid w-full max-w-292 grid-cols-1 gap-4 lg:min-h-[calc(100vh-3rem)] lg:grid-cols-[minmax(0,33fr)_minmax(0,35fr)] lg:gap-12 xl:gap-20">
        <aside className=" flex-col rounded-3xl bg-[#7B502E] p-8 text-white lg:flex xl:p-10 md:flex">
          <div className="flex w-fit flex-col items-center">
            <Image
              src="/assets/images/poshak-logo.png"
              alt="POSHAK"
              width={140}
              height={64}
              className="h-16 w-auto object-contain"
            />
            <span className="text-sm tracking-wide">ADMIN</span>
          </div>

          <div className="my-auto">
            <h1 className="font-['Playfair_Display'] text-5xl font-normal leading-tight">
              Welcome to POSHAK
            </h1>
            <p className="mt-8 max-w-sm font-['Playfair_Display'] text-sm leading-relaxed">
              Manage your store effortlessly.
              <br />
              Track orders, organize products, monitor inventory and keep your
              business running smoothly
              <br />- all from one place.
            </p>
          </div>
        </aside>

        {/* Right form */}
        <section className="flex items-center justify-center px-0 py-2 lg:px-2 lg:py-8">
          <div className="w-full max-w-lg">
            <h2 className="font-['Playfair_Display'] text-3xl font-semibold text-black">
              Welcome Back
            </h2>
            <p className="mt-1.5 mb-8 text-sm text-black">
              Enter your details to continue
            </p>

            <form onSubmit={handleSubmit(submitForm)}>
              {/* Email */}
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-black"
              >
                Email Address
              </label>
              <div className="group flex h-12 items-center gap-3 rounded-[10px] border border-[#454545] px-4 transition-colors duration-200 hover:border-[#7b502f] focus-within:border-[#7b502f] focus-within:ring-2 focus-within:ring-[#7b502f]/30 mb-3">
                <svg
                  className="size-5 shrink-0 text-black"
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
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  autoComplete="email"
                  required
                  className="min-w-0 flex-1 border-0 bg-transparent font-['Inter'] text-sm text-black outline-none! ring-0 shadow-none! placeholder:text-[#454545]"
                  {...register("email")}
                />
              </div>

              {/* Password */}
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-black"
              >
                Password
              </label>
              <div className="group flex h-12 items-center gap-3 rounded-[10px] border border-[#454545] px-4 transition-colors duration-200 hover:border-[#7b502f] focus-within:border-[#7b502f] focus-within:ring-2 focus-within:ring-[#7b502f]/30 mb-3">
                <svg
                  className="size-5 shrink-0 text-black"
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
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                  className="min-w-0 flex-1 border-0 bg-transparent font-['Inter'] text-sm text-black outline-none! ring-0 shadow-none! placeholder:text-[#454545]"
                  {...register("password")}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="shrink-0 cursor-pointer text-black outline-none! hover:text-[#7b502f]"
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

              {/* Remember me / Forgot password */}
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
                <label className="flex cursor-pointer items-center gap-2 text-black">
                  <input
                    type="checkbox"
                    className="size-4 rounded accent-[#7b502f]"
                    {...register("remember")}
                  />
                  Remember me
                </label>
                <Link
                  href="/admin/forgot-password"
                  className="text-sm font-medium text-black hover:underline"
                >
                  Forgot Password?
                </Link>
              </div>

              <button
                type="submit"
                className="mt-6 h-12 w-full cursor-pointer rounded-lg bg-[#7b502e] text-sm font-medium text-white shadow-sm transition-opacity hover:opacity-90"
              >
                Sign in to dashboard
              </button>
            </form>
          </div>
        </section>
      </div>
    </main>
  );
}
