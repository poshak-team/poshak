import React from "react";

const TestPage = () => {
  return (
    <section
      id="pl-grid"
      aria-labelledby="pl-grid-title"
      class="px-4 py-12 md:px-8 md:py-16"
    >
      <h1>Learning Pull Request</h1>
      <div class="mx-auto max-w-7xl">
        <div class="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <div>
            <h2
              id="pl-grid-title"
              class="text-2xl font-semibold tracking-tight text-balance text-neutral-950 dark:text-neutral-50"
            >
              Bestselling watches
            </h2>
            <p class="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
              Free delivery and 30-day returns on every watch.
            </p>
          </div>
          <a
            href="#"
            class="group/all inline-flex items-center gap-1 rounded-sm text-sm font-medium whitespace-nowrap text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 dark:text-zinc-50 dark:focus-visible:outline-zinc-50"
          >
            Shop all watches
            <svg
              class="size-4 shrink-0 transition-transform duration-200 group-hover/all:translate-x-0.5 motion-reduce:transition-none"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.75"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </a>
        </div>
        <ul class="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 md:grid-cols-4">
          <li class="group relative rounded-xl has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-zinc-950 dark:has-[a:focus-visible]:outline-zinc-50">
            <div class="relative aspect-square overflow-hidden rounded-xl bg-neutral-100 dark:bg-neutral-800">
              <img
                src="https://readymadeui.com/images/watch1.webp"
                alt="Gold automatic watch with a brown dial and a gold link bracelet"
                class="size-full object-contain p-4 transition-transform duration-300 ease-out motion-safe:group-hover:scale-105 motion-reduce:transition-none sm:p-6 [@media(pointer:coarse)]:pb-14"
              />
              <button
                type="button"
                data-save=""
                aria-pressed="false"
                aria-label="Save Aurelia 36 to wishlist"
                class="group/save absolute top-2 right-2 z-10 inline-flex size-8 cursor-pointer items-center justify-center rounded-full bg-white/90 text-neutral-600 shadow-xs backdrop-blur transition-colors duration-150 hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 aria-pressed:text-red-600 motion-reduce:transition-none sm:top-3 sm:right-3 dark:bg-neutral-900/90 dark:text-neutral-400 dark:hover:text-neutral-50 dark:focus-visible:outline-zinc-50 dark:aria-pressed:text-red-400"
              >
                <svg
                  class="size-4 group-aria-pressed/save:fill-current"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.75"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                </svg>
              </button>
              <div class="absolute inset-x-2 bottom-2 z-10 opacity-0 transition duration-200 ease-out group-focus-within:opacity-100 group-hover:opacity-100 motion-safe:translate-y-2 motion-safe:group-focus-within:translate-y-0 motion-safe:group-hover:translate-y-0 motion-reduce:transition-none sm:inset-x-3 sm:bottom-3 [@media(pointer:coarse)]:translate-y-0 [@media(pointer:coarse)]:opacity-100">
                <button
                  type="button"
                  data-add=""
                  data-name="Aurelia 36"
                  class="group/add inline-grid h-9 w-full cursor-pointer place-items-center rounded-lg bg-white px-3 text-sm font-medium whitespace-nowrap text-neutral-950 shadow-xs ring-1 ring-neutral-950/10 transition-colors duration-150 hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 active:translate-y-px motion-reduce:transition-none dark:bg-neutral-900 dark:text-neutral-50 dark:ring-neutral-700 dark:hover:bg-neutral-800 dark:focus-visible:outline-zinc-50"
                >
                  <span class="col-start-1 row-start-1 flex items-center gap-1.5 group-data-added/add:invisible">
                    <svg
                      class="size-4 shrink-0"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.75"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14" />
                      <path d="M12 5v14" />
                    </svg>
                    Quick add<span class="sr-only">: Aurelia 36</span>
                  </span>
                  <span class="invisible col-start-1 row-start-1 flex items-center gap-1.5 group-data-added/add:visible">
                    <svg
                      class="size-4 shrink-0"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.75"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    Added<span class="sr-only">: Aurelia 36</span>
                  </span>
                </button>
              </div>
            </div>
            <div class="mt-3">
              <h3 class="text-sm font-medium text-neutral-950 dark:text-neutral-50">
                <a
                  href="#"
                  class="after:absolute after:inset-0 focus-visible:outline-hidden"
                >
                  Aurelia 36
                </a>
              </h3>
              <p class="mt-0.5 text-sm text-neutral-600 dark:text-neutral-400">
                Gold · brown dial
              </p>
              <p class="mt-1.5 text-sm font-medium text-neutral-950 tabular-nums dark:text-neutral-50">
                $1,240
              </p>
              <p class="mt-1.5 flex items-center gap-1 text-xs text-neutral-600 dark:text-neutral-400">
                <svg
                  class="size-3.5 shrink-0 fill-[#ffc107] text-[#ffc107]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.75"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                </svg>
                <span aria-hidden="true">
                  <span class="font-medium text-neutral-950 dark:text-neutral-50">
                    4.8
                  </span>{" "}
                  (126)
                </span>
                <span class="sr-only">4.8 out of 5, 126 reviews</span>
              </p>
            </div>
          </li>
          <li class="group relative rounded-xl has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-zinc-950 dark:has-[a:focus-visible]:outline-zinc-50">
            <div class="relative aspect-square overflow-hidden rounded-xl bg-neutral-100 dark:bg-neutral-800">
              <img
                src="https://readymadeui.com/images/watch2.webp"
                alt="Rose gold smartwatch with a blush pink sport band"
                class="size-full object-contain p-4 transition-transform duration-300 ease-out motion-safe:group-hover:scale-105 motion-reduce:transition-none sm:p-6 [@media(pointer:coarse)]:pb-14"
              />
              <span class="absolute top-2 left-2 rounded-full bg-white px-2 py-0.5 text-xs font-medium whitespace-nowrap text-neutral-950 shadow-xs sm:top-3 sm:left-3 dark:bg-neutral-900 dark:text-neutral-50">
                New
              </span>
              <button
                type="button"
                data-save=""
                aria-pressed="false"
                aria-label="Save Pulse S to wishlist"
                class="group/save absolute top-2 right-2 z-10 inline-flex size-8 cursor-pointer items-center justify-center rounded-full bg-white/90 text-neutral-600 shadow-xs backdrop-blur transition-colors duration-150 hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 aria-pressed:text-red-600 motion-reduce:transition-none sm:top-3 sm:right-3 dark:bg-neutral-900/90 dark:text-neutral-400 dark:hover:text-neutral-50 dark:focus-visible:outline-zinc-50 dark:aria-pressed:text-red-400"
              >
                <svg
                  class="size-4 group-aria-pressed/save:fill-current"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.75"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                </svg>
              </button>
              <div class="absolute inset-x-2 bottom-2 z-10 opacity-0 transition duration-200 ease-out group-focus-within:opacity-100 group-hover:opacity-100 motion-safe:translate-y-2 motion-safe:group-focus-within:translate-y-0 motion-safe:group-hover:translate-y-0 motion-reduce:transition-none sm:inset-x-3 sm:bottom-3 [@media(pointer:coarse)]:translate-y-0 [@media(pointer:coarse)]:opacity-100">
                <button
                  type="button"
                  data-add=""
                  data-name="Pulse S"
                  class="group/add inline-grid h-9 w-full cursor-pointer place-items-center rounded-lg bg-white px-3 text-sm font-medium whitespace-nowrap text-neutral-950 shadow-xs ring-1 ring-neutral-950/10 transition-colors duration-150 hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 active:translate-y-px motion-reduce:transition-none dark:bg-neutral-900 dark:text-neutral-50 dark:ring-neutral-700 dark:hover:bg-neutral-800 dark:focus-visible:outline-zinc-50"
                >
                  <span class="col-start-1 row-start-1 flex items-center gap-1.5 group-data-added/add:invisible">
                    <svg
                      class="size-4 shrink-0"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.75"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14" />
                      <path d="M12 5v14" />
                    </svg>
                    Quick add<span class="sr-only">: Pulse S</span>
                  </span>
                  <span class="invisible col-start-1 row-start-1 flex items-center gap-1.5 group-data-added/add:visible">
                    <svg
                      class="size-4 shrink-0"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.75"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    Added<span class="sr-only">: Pulse S</span>
                  </span>
                </button>
              </div>
            </div>
            <div class="mt-3">
              <h3 class="text-sm font-medium text-neutral-950 dark:text-neutral-50">
                <a
                  href="#"
                  class="after:absolute after:inset-0 focus-visible:outline-hidden"
                >
                  Pulse S
                </a>
              </h3>
              <p class="mt-0.5 text-sm text-neutral-600 dark:text-neutral-400">
                Rose gold · 41 mm
              </p>
              <p class="mt-1.5 text-sm font-medium text-neutral-950 tabular-nums dark:text-neutral-50">
                $329
              </p>
              <p class="mt-1.5 flex items-center gap-1 text-xs text-neutral-600 dark:text-neutral-400">
                <svg
                  class="size-3.5 shrink-0 fill-[#ffc107] text-[#ffc107]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.75"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                </svg>
                <span aria-hidden="true">
                  <span class="font-medium text-neutral-950 dark:text-neutral-50">
                    4.6
                  </span>{" "}
                  (386)
                </span>
                <span class="sr-only">4.6 out of 5, 386 reviews</span>
              </p>
            </div>
          </li>
          <li class="group relative rounded-xl has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-zinc-950 dark:has-[a:focus-visible]:outline-zinc-50">
            <div class="relative aspect-square overflow-hidden rounded-xl bg-neutral-100 dark:bg-neutral-800">
              <img
                src="https://readymadeui.com/images/watch3.webp"
                alt="Steel pilot chronograph with an olive dial on a brown leather strap"
                class="size-full object-contain p-4 transition-transform duration-300 ease-out motion-safe:group-hover:scale-105 motion-reduce:transition-none sm:p-6 [@media(pointer:coarse)]:pb-14"
              />
              <span class="absolute top-2 left-2 rounded-full bg-red-600 px-2 py-0.5 text-xs font-medium whitespace-nowrap text-white tabular-nums sm:top-3 sm:left-3">
                −20%<span class="sr-only"> off</span>
              </span>
              <button
                type="button"
                data-save=""
                aria-pressed="false"
                aria-label="Save Aviator Chrono to wishlist"
                class="group/save absolute top-2 right-2 z-10 inline-flex size-8 cursor-pointer items-center justify-center rounded-full bg-white/90 text-neutral-600 shadow-xs backdrop-blur transition-colors duration-150 hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 aria-pressed:text-red-600 motion-reduce:transition-none sm:top-3 sm:right-3 dark:bg-neutral-900/90 dark:text-neutral-400 dark:hover:text-neutral-50 dark:focus-visible:outline-zinc-50 dark:aria-pressed:text-red-400"
              >
                <svg
                  class="size-4 group-aria-pressed/save:fill-current"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.75"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                </svg>
              </button>
              <div class="absolute inset-x-2 bottom-2 z-10 opacity-0 transition duration-200 ease-out group-focus-within:opacity-100 group-hover:opacity-100 motion-safe:translate-y-2 motion-safe:group-focus-within:translate-y-0 motion-safe:group-hover:translate-y-0 motion-reduce:transition-none sm:inset-x-3 sm:bottom-3 [@media(pointer:coarse)]:translate-y-0 [@media(pointer:coarse)]:opacity-100">
                <button
                  type="button"
                  data-add=""
                  data-name="Aviator Chrono"
                  class="group/add inline-grid h-9 w-full cursor-pointer place-items-center rounded-lg bg-white px-3 text-sm font-medium whitespace-nowrap text-neutral-950 shadow-xs ring-1 ring-neutral-950/10 transition-colors duration-150 hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 active:translate-y-px motion-reduce:transition-none dark:bg-neutral-900 dark:text-neutral-50 dark:ring-neutral-700 dark:hover:bg-neutral-800 dark:focus-visible:outline-zinc-50"
                >
                  <span class="col-start-1 row-start-1 flex items-center gap-1.5 group-data-added/add:invisible">
                    <svg
                      class="size-4 shrink-0"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.75"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14" />
                      <path d="M12 5v14" />
                    </svg>
                    Quick add<span class="sr-only">: Aviator Chrono</span>
                  </span>
                  <span class="invisible col-start-1 row-start-1 flex items-center gap-1.5 group-data-added/add:visible">
                    <svg
                      class="size-4 shrink-0"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.75"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    Added<span class="sr-only">: Aviator Chrono</span>
                  </span>
                </button>
              </div>
            </div>
            <div class="mt-3">
              <h3 class="text-sm font-medium text-neutral-950 dark:text-neutral-50">
                <a
                  href="#"
                  class="after:absolute after:inset-0 focus-visible:outline-hidden"
                >
                  Aviator Chrono
                </a>
              </h3>
              <p class="mt-0.5 text-sm text-neutral-600 dark:text-neutral-400">
                Olive dial · leather
              </p>
              <p class="mt-1.5 text-sm tabular-nums">
                <span class="sr-only">Sale price </span>
                <span class="font-medium text-red-700 dark:text-red-400">
                  $496
                </span>{" "}
                <span class="text-neutral-600 line-through dark:text-neutral-400">
                  <span class="sr-only">Was </span>$620
                </span>
              </p>
              <p class="mt-1.5 flex items-center gap-1 text-xs text-neutral-600 dark:text-neutral-400">
                <svg
                  class="size-3.5 shrink-0 fill-[#ffc107] text-[#ffc107]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.75"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                </svg>
                <span aria-hidden="true">
                  <span class="font-medium text-neutral-950 dark:text-neutral-50">
                    4.7
                  </span>{" "}
                  (212)
                </span>
                <span class="sr-only">4.7 out of 5, 212 reviews</span>
              </p>
            </div>
          </li>
          <li class="group relative rounded-xl has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-zinc-950 dark:has-[a:focus-visible]:outline-zinc-50">
            <div class="relative aspect-square overflow-hidden rounded-xl bg-neutral-100 dark:bg-neutral-800">
              <img
                src="https://readymadeui.com/images/watch4.webp"
                alt="Two-tone steel and rose gold watch with a white dial"
                class="size-full object-contain p-4 transition-transform duration-300 ease-out motion-safe:group-hover:scale-105 motion-reduce:transition-none sm:p-6 [@media(pointer:coarse)]:pb-14"
              />
              <span class="absolute top-2 left-2 rounded-full bg-amber-50 px-2 py-0.5 text-xs font-medium whitespace-nowrap text-amber-800 ring-1 ring-amber-600/20 ring-inset sm:top-3 sm:left-3 dark:bg-amber-500/10 dark:text-amber-400 dark:ring-amber-500/20 dark:backdrop-blur">
                Only 3 left
              </span>
              <button
                type="button"
                data-save=""
                aria-pressed="false"
                aria-label="Save Riviera 38 to wishlist"
                class="group/save absolute top-2 right-2 z-10 inline-flex size-8 cursor-pointer items-center justify-center rounded-full bg-white/90 text-neutral-600 shadow-xs backdrop-blur transition-colors duration-150 hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 aria-pressed:text-red-600 motion-reduce:transition-none sm:top-3 sm:right-3 dark:bg-neutral-900/90 dark:text-neutral-400 dark:hover:text-neutral-50 dark:focus-visible:outline-zinc-50 dark:aria-pressed:text-red-400"
              >
                <svg
                  class="size-4 group-aria-pressed/save:fill-current"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.75"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                </svg>
              </button>
              <div class="absolute inset-x-2 bottom-2 z-10 opacity-0 transition duration-200 ease-out group-focus-within:opacity-100 group-hover:opacity-100 motion-safe:translate-y-2 motion-safe:group-focus-within:translate-y-0 motion-safe:group-hover:translate-y-0 motion-reduce:transition-none sm:inset-x-3 sm:bottom-3 [@media(pointer:coarse)]:translate-y-0 [@media(pointer:coarse)]:opacity-100">
                <button
                  type="button"
                  data-add=""
                  data-name="Riviera 38"
                  class="group/add inline-grid h-9 w-full cursor-pointer place-items-center rounded-lg bg-white px-3 text-sm font-medium whitespace-nowrap text-neutral-950 shadow-xs ring-1 ring-neutral-950/10 transition-colors duration-150 hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 active:translate-y-px motion-reduce:transition-none dark:bg-neutral-900 dark:text-neutral-50 dark:ring-neutral-700 dark:hover:bg-neutral-800 dark:focus-visible:outline-zinc-50"
                >
                  <span class="col-start-1 row-start-1 flex items-center gap-1.5 group-data-added/add:invisible">
                    <svg
                      class="size-4 shrink-0"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.75"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14" />
                      <path d="M12 5v14" />
                    </svg>
                    Quick add<span class="sr-only">: Riviera 38</span>
                  </span>
                  <span class="invisible col-start-1 row-start-1 flex items-center gap-1.5 group-data-added/add:visible">
                    <svg
                      class="size-4 shrink-0"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.75"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    Added<span class="sr-only">: Riviera 38</span>
                  </span>
                </button>
              </div>
            </div>
            <div class="mt-3">
              <h3 class="text-sm font-medium text-neutral-950 dark:text-neutral-50">
                <a
                  href="#"
                  class="after:absolute after:inset-0 focus-visible:outline-hidden"
                >
                  Riviera 38
                </a>
              </h3>
              <p class="mt-0.5 text-sm text-neutral-600 dark:text-neutral-400">
                Two-tone · white dial
              </p>
              <p class="mt-1.5 text-sm font-medium text-neutral-950 tabular-nums dark:text-neutral-50">
                $890
              </p>
              <p class="mt-1.5 flex items-center gap-1 text-xs text-neutral-600 dark:text-neutral-400">
                <svg
                  class="size-3.5 shrink-0 fill-[#ffc107] text-[#ffc107]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.75"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                </svg>
                <span aria-hidden="true">
                  <span class="font-medium text-neutral-950 dark:text-neutral-50">
                    4.9
                  </span>{" "}
                  (58)
                </span>
                <span class="sr-only">4.9 out of 5, 58 reviews</span>
              </p>
            </div>
          </li>
          <li class="group relative rounded-xl has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-zinc-950 dark:has-[a:focus-visible]:outline-zinc-50">
            <div class="relative aspect-square overflow-hidden rounded-xl bg-neutral-100 dark:bg-neutral-800">
              <img
                src="https://readymadeui.com/images/watch5.webp"
                alt="Silver smartwatch with an analogue face and a white sport band"
                class="size-full object-contain p-4 transition-transform duration-300 ease-out motion-safe:group-hover:scale-105 motion-reduce:transition-none sm:p-6 [@media(pointer:coarse)]:pb-14"
              />
              <button
                type="button"
                data-save=""
                aria-pressed="false"
                aria-label="Save Halo Classic to wishlist"
                class="group/save absolute top-2 right-2 z-10 inline-flex size-8 cursor-pointer items-center justify-center rounded-full bg-white/90 text-neutral-600 shadow-xs backdrop-blur transition-colors duration-150 hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 aria-pressed:text-red-600 motion-reduce:transition-none sm:top-3 sm:right-3 dark:bg-neutral-900/90 dark:text-neutral-400 dark:hover:text-neutral-50 dark:focus-visible:outline-zinc-50 dark:aria-pressed:text-red-400"
              >
                <svg
                  class="size-4 group-aria-pressed/save:fill-current"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.75"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                </svg>
              </button>
              <div class="absolute inset-x-2 bottom-2 z-10 opacity-0 transition duration-200 ease-out group-focus-within:opacity-100 group-hover:opacity-100 motion-safe:translate-y-2 motion-safe:group-focus-within:translate-y-0 motion-safe:group-hover:translate-y-0 motion-reduce:transition-none sm:inset-x-3 sm:bottom-3 [@media(pointer:coarse)]:translate-y-0 [@media(pointer:coarse)]:opacity-100">
                <button
                  type="button"
                  data-add=""
                  data-name="Halo Classic"
                  class="group/add inline-grid h-9 w-full cursor-pointer place-items-center rounded-lg bg-white px-3 text-sm font-medium whitespace-nowrap text-neutral-950 shadow-xs ring-1 ring-neutral-950/10 transition-colors duration-150 hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 active:translate-y-px motion-reduce:transition-none dark:bg-neutral-900 dark:text-neutral-50 dark:ring-neutral-700 dark:hover:bg-neutral-800 dark:focus-visible:outline-zinc-50"
                >
                  <span class="col-start-1 row-start-1 flex items-center gap-1.5 group-data-added/add:invisible">
                    <svg
                      class="size-4 shrink-0"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.75"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14" />
                      <path d="M12 5v14" />
                    </svg>
                    Quick add<span class="sr-only">: Halo Classic</span>
                  </span>
                  <span class="invisible col-start-1 row-start-1 flex items-center gap-1.5 group-data-added/add:visible">
                    <svg
                      class="size-4 shrink-0"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.75"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    Added<span class="sr-only">: Halo Classic</span>
                  </span>
                </button>
              </div>
            </div>
            <div class="mt-3">
              <h3 class="text-sm font-medium text-neutral-950 dark:text-neutral-50">
                <a
                  href="#"
                  class="after:absolute after:inset-0 focus-visible:outline-hidden"
                >
                  Halo Classic
                </a>
              </h3>
              <p class="mt-0.5 text-sm text-neutral-600 dark:text-neutral-400">
                Silver · 41 mm
              </p>
              <p class="mt-1.5 text-sm font-medium text-neutral-950 tabular-nums dark:text-neutral-50">
                $299
              </p>
              <p class="mt-1.5 flex items-center gap-1 text-xs text-neutral-600 dark:text-neutral-400">
                <svg
                  class="size-3.5 shrink-0 fill-[#ffc107] text-[#ffc107]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.75"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                </svg>
                <span aria-hidden="true">
                  <span class="font-medium text-neutral-950 dark:text-neutral-50">
                    4.5
                  </span>{" "}
                  (1,204)
                </span>
                <span class="sr-only">4.5 out of 5, 1,204 reviews</span>
              </p>
            </div>
          </li>
          <li class="group relative rounded-xl has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-zinc-950 dark:has-[a:focus-visible]:outline-zinc-50">
            <div class="relative aspect-square overflow-hidden rounded-xl bg-neutral-100 dark:bg-neutral-800">
              <img
                src="https://readymadeui.com/images/watch6.webp"
                alt="Black smartwatch with a black sport band, its screen off"
                class="size-full object-contain p-4 transition-transform duration-300 ease-out motion-safe:group-hover:scale-105 motion-reduce:transition-none sm:p-6 [@media(pointer:coarse)]:pb-14"
              />
              <button
                type="button"
                data-save=""
                aria-pressed="false"
                aria-label="Save Halo Core to wishlist"
                class="group/save absolute top-2 right-2 z-10 inline-flex size-8 cursor-pointer items-center justify-center rounded-full bg-white/90 text-neutral-600 shadow-xs backdrop-blur transition-colors duration-150 hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 aria-pressed:text-red-600 motion-reduce:transition-none sm:top-3 sm:right-3 dark:bg-neutral-900/90 dark:text-neutral-400 dark:hover:text-neutral-50 dark:focus-visible:outline-zinc-50 dark:aria-pressed:text-red-400"
              >
                <svg
                  class="size-4 group-aria-pressed/save:fill-current"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.75"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                </svg>
              </button>
              <div class="absolute inset-x-2 bottom-2 z-10 opacity-0 transition duration-200 ease-out group-focus-within:opacity-100 group-hover:opacity-100 motion-safe:translate-y-2 motion-safe:group-focus-within:translate-y-0 motion-safe:group-hover:translate-y-0 motion-reduce:transition-none sm:inset-x-3 sm:bottom-3 [@media(pointer:coarse)]:translate-y-0 [@media(pointer:coarse)]:opacity-100">
                <button
                  type="button"
                  data-add=""
                  data-name="Halo Core"
                  class="group/add inline-grid h-9 w-full cursor-pointer place-items-center rounded-lg bg-white px-3 text-sm font-medium whitespace-nowrap text-neutral-950 shadow-xs ring-1 ring-neutral-950/10 transition-colors duration-150 hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 active:translate-y-px motion-reduce:transition-none dark:bg-neutral-900 dark:text-neutral-50 dark:ring-neutral-700 dark:hover:bg-neutral-800 dark:focus-visible:outline-zinc-50"
                >
                  <span class="col-start-1 row-start-1 flex items-center gap-1.5 group-data-added/add:invisible">
                    <svg
                      class="size-4 shrink-0"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.75"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14" />
                      <path d="M12 5v14" />
                    </svg>
                    Quick add<span class="sr-only">: Halo Core</span>
                  </span>
                  <span class="invisible col-start-1 row-start-1 flex items-center gap-1.5 group-data-added/add:visible">
                    <svg
                      class="size-4 shrink-0"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.75"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    Added<span class="sr-only">: Halo Core</span>
                  </span>
                </button>
              </div>
            </div>
            <div class="mt-3">
              <h3 class="text-sm font-medium text-neutral-950 dark:text-neutral-50">
                <a
                  href="#"
                  class="after:absolute after:inset-0 focus-visible:outline-hidden"
                >
                  Halo Core
                </a>
              </h3>
              <p class="mt-0.5 text-sm text-neutral-600 dark:text-neutral-400">
                Midnight · 45 mm
              </p>
              <p class="mt-1.5 text-sm font-medium text-neutral-950 tabular-nums dark:text-neutral-50">
                $249
              </p>
              <p class="mt-1.5 flex items-center gap-1 text-xs text-neutral-600 dark:text-neutral-400">
                <svg
                  class="size-3.5 shrink-0 fill-[#ffc107] text-[#ffc107]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.75"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                </svg>
                <span aria-hidden="true">
                  <span class="font-medium text-neutral-950 dark:text-neutral-50">
                    4.4
                  </span>{" "}
                  (931)
                </span>
                <span class="sr-only">4.4 out of 5, 931 reviews</span>
              </p>
            </div>
          </li>
          <li class="group relative rounded-xl has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-zinc-950 dark:has-[a:focus-visible]:outline-zinc-50">
            <div class="relative aspect-square overflow-hidden rounded-xl bg-neutral-100 dark:bg-neutral-800">
              <img
                src="https://readymadeui.com/images/watch7.webp"
                alt="Rugged black smartwatch with an orange-accented digital face"
                class="size-full object-contain p-4 transition-transform duration-300 ease-out motion-safe:group-hover:scale-105 motion-reduce:transition-none sm:p-6 [@media(pointer:coarse)]:pb-14"
              />
              <span class="absolute top-2 left-2 rounded-full bg-white px-2 py-0.5 text-xs font-medium whitespace-nowrap text-neutral-950 shadow-xs sm:top-3 sm:left-3 dark:bg-neutral-900 dark:text-neutral-50">
                New
              </span>
              <button
                type="button"
                data-save=""
                aria-pressed="false"
                aria-label="Save Ridge Pro to wishlist"
                class="group/save absolute top-2 right-2 z-10 inline-flex size-8 cursor-pointer items-center justify-center rounded-full bg-white/90 text-neutral-600 shadow-xs backdrop-blur transition-colors duration-150 hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 aria-pressed:text-red-600 motion-reduce:transition-none sm:top-3 sm:right-3 dark:bg-neutral-900/90 dark:text-neutral-400 dark:hover:text-neutral-50 dark:focus-visible:outline-zinc-50 dark:aria-pressed:text-red-400"
              >
                <svg
                  class="size-4 group-aria-pressed/save:fill-current"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.75"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                </svg>
              </button>
              <div class="absolute inset-x-2 bottom-2 z-10 opacity-0 transition duration-200 ease-out group-focus-within:opacity-100 group-hover:opacity-100 motion-safe:translate-y-2 motion-safe:group-focus-within:translate-y-0 motion-safe:group-hover:translate-y-0 motion-reduce:transition-none sm:inset-x-3 sm:bottom-3 [@media(pointer:coarse)]:translate-y-0 [@media(pointer:coarse)]:opacity-100">
                <button
                  type="button"
                  data-add=""
                  data-name="Ridge Pro"
                  class="group/add inline-grid h-9 w-full cursor-pointer place-items-center rounded-lg bg-white px-3 text-sm font-medium whitespace-nowrap text-neutral-950 shadow-xs ring-1 ring-neutral-950/10 transition-colors duration-150 hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 active:translate-y-px motion-reduce:transition-none dark:bg-neutral-900 dark:text-neutral-50 dark:ring-neutral-700 dark:hover:bg-neutral-800 dark:focus-visible:outline-zinc-50"
                >
                  <span class="col-start-1 row-start-1 flex items-center gap-1.5 group-data-added/add:invisible">
                    <svg
                      class="size-4 shrink-0"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.75"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14" />
                      <path d="M12 5v14" />
                    </svg>
                    Quick add<span class="sr-only">: Ridge Pro</span>
                  </span>
                  <span class="invisible col-start-1 row-start-1 flex items-center gap-1.5 group-data-added/add:visible">
                    <svg
                      class="size-4 shrink-0"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.75"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    Added<span class="sr-only">: Ridge Pro</span>
                  </span>
                </button>
              </div>
            </div>
            <div class="mt-3">
              <h3 class="text-sm font-medium text-neutral-950 dark:text-neutral-50">
                <a
                  href="#"
                  class="after:absolute after:inset-0 focus-visible:outline-hidden"
                >
                  Ridge Pro
                </a>
              </h3>
              <p class="mt-0.5 text-sm text-neutral-600 dark:text-neutral-400">
                Black · 49 mm titanium
              </p>
              <p class="mt-1.5 text-sm font-medium text-neutral-950 tabular-nums dark:text-neutral-50">
                $449
              </p>
              <p class="mt-1.5 flex items-center gap-1 text-xs text-neutral-600 dark:text-neutral-400">
                <svg
                  class="size-3.5 shrink-0 fill-[#ffc107] text-[#ffc107]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.75"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                </svg>
                <span aria-hidden="true">
                  <span class="font-medium text-neutral-950 dark:text-neutral-50">
                    4.7
                  </span>{" "}
                  (97)
                </span>
                <span class="sr-only">4.7 out of 5, 97 reviews</span>
              </p>
            </div>
          </li>
          <li class="group relative rounded-xl has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-zinc-950 dark:has-[a:focus-visible]:outline-zinc-50">
            <div class="relative aspect-square overflow-hidden rounded-xl bg-neutral-100 dark:bg-neutral-800">
              <img
                src="https://readymadeui.com/images/watch8.webp"
                alt="Black smartwatch showing 10:08 over a sunset watch face"
                class="size-full object-contain p-4 transition-transform duration-300 ease-out motion-safe:group-hover:scale-105 motion-reduce:transition-none sm:p-6 [@media(pointer:coarse)]:pb-14"
              />
              <button
                type="button"
                data-save=""
                aria-pressed="false"
                aria-label="Save Pulse Active to wishlist"
                class="group/save absolute top-2 right-2 z-10 inline-flex size-8 cursor-pointer items-center justify-center rounded-full bg-white/90 text-neutral-600 shadow-xs backdrop-blur transition-colors duration-150 hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 aria-pressed:text-red-600 motion-reduce:transition-none sm:top-3 sm:right-3 dark:bg-neutral-900/90 dark:text-neutral-400 dark:hover:text-neutral-50 dark:focus-visible:outline-zinc-50 dark:aria-pressed:text-red-400"
              >
                <svg
                  class="size-4 group-aria-pressed/save:fill-current"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.75"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                </svg>
              </button>
              <div class="absolute inset-x-2 bottom-2 z-10 opacity-0 transition duration-200 ease-out group-focus-within:opacity-100 group-hover:opacity-100 motion-safe:translate-y-2 motion-safe:group-focus-within:translate-y-0 motion-safe:group-hover:translate-y-0 motion-reduce:transition-none sm:inset-x-3 sm:bottom-3 [@media(pointer:coarse)]:translate-y-0 [@media(pointer:coarse)]:opacity-100">
                <button
                  type="button"
                  data-add=""
                  data-name="Pulse Active"
                  class="group/add inline-grid h-9 w-full cursor-pointer place-items-center rounded-lg bg-white px-3 text-sm font-medium whitespace-nowrap text-neutral-950 shadow-xs ring-1 ring-neutral-950/10 transition-colors duration-150 hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 active:translate-y-px motion-reduce:transition-none dark:bg-neutral-900 dark:text-neutral-50 dark:ring-neutral-700 dark:hover:bg-neutral-800 dark:focus-visible:outline-zinc-50"
                >
                  <span class="col-start-1 row-start-1 flex items-center gap-1.5 group-data-added/add:invisible">
                    <svg
                      class="size-4 shrink-0"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.75"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14" />
                      <path d="M12 5v14" />
                    </svg>
                    Quick add<span class="sr-only">: Pulse Active</span>
                  </span>
                  <span class="invisible col-start-1 row-start-1 flex items-center gap-1.5 group-data-added/add:visible">
                    <svg
                      class="size-4 shrink-0"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.75"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    Added<span class="sr-only">: Pulse Active</span>
                  </span>
                </button>
              </div>
            </div>
            <div class="mt-3">
              <h3 class="text-sm font-medium text-neutral-950 dark:text-neutral-50">
                <a
                  href="#"
                  class="after:absolute after:inset-0 focus-visible:outline-hidden"
                >
                  Pulse Active
                </a>
              </h3>
              <p class="mt-0.5 text-sm text-neutral-600 dark:text-neutral-400">
                Black · 45 mm
              </p>
              <p class="mt-1.5 text-sm font-medium text-neutral-950 tabular-nums dark:text-neutral-50">
                $279
              </p>
              <p class="mt-1.5 flex items-center gap-1 text-xs text-neutral-600 dark:text-neutral-400">
                <svg
                  class="size-3.5 shrink-0 fill-[#ffc107] text-[#ffc107]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.75"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                </svg>
                <span aria-hidden="true">
                  <span class="font-medium text-neutral-950 dark:text-neutral-50">
                    4.6
                  </span>{" "}
                  (640)
                </span>
                <span class="sr-only">4.6 out of 5, 640 reviews</span>
              </p>
            </div>
          </li>
        </ul>
        <p id="pl-grid-status" role="status" class="sr-only"></p>
      </div>
    </section>
  );
};

export default TestPage;
