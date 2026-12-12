import Container from "@/components/ui/Container";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const page = () => {
  return (
    <>
      <Container>
        {/* 1. Hero Section */}
        <section className="pt-4">
          <div className="relative flex min-h-105 items-center justify-center overflow-hidden bg-[#2F4F43] sm:min-h-120 lg:h-158">
            <Image
              src="/assets/images/poshak-hero.png"
              alt="banner-image"
              fill
              className="object-cover object-center"
            />

            <div className="absolute inset-0 bg-black/25" />

            <div className="relative z-10 flex flex-col items-center px-4 text-center text-white mt-70">
              <h1 className="font-rampart text-5xl leading-none font-normal not-italic tracking-widest text-[#FFFFFF] uppercase drop-shadow sm:text-7xl lg:text-[10rem]">
                Poshak
              </h1>
              <Link
                href="/collections"
                className="mt-[1.6rem] inline-flex items-center justify-center gap-2.5 rounded-[0.625rem] border border-[#FFF] bg-[#1E1E1E]/55 p-2.5 text-xs font-medium tracking-wide text-white backdrop-blur-[1px] transition hover:bg-white hover:text-[#1E1E1E]"
              >
                Discover The Collection
              </Link>
            </div>
          </div>
        </section>

        {/* 2. Timeless Styles & Tops/Bottoms Showcase */}
        <section className="py-12">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
            {/* Left Tall Card */}
            <div className="group relative block min-h-95 overflow-hidden bg-[#E5E0D5] md:col-span-5 md:row-span-2 md:min-h-160">
              <Image
                src="/assets/images/timeless-styles.png"
                alt="Timeless styles for every occasion"
                fill
                sizes="(max-width: 768px) 100vw, 42vw"
                className="object-cover object-top transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/65 via-black/15 to-transparent" />
              <div className="absolute right-5 bottom-5 left-5 text-white">
                <p className="text-lg sm:text-4xl leading-[normal] font-medium font-montserrat tracking-wide uppercase">
                  TIMELESS STYLES
                  <br />
                  FOR EVERY OCCASSION
                </p>
              </div>
            </div>

            {/* Top Middle: TOPS */}
            <div className="group relative block mt-6.5 h-60 md:h-124 overflow-hidden bg-[#E5E0D5] md:col-span-4">
              <Image
                src="/assets/images/tops.png"
                alt="Tops collection"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover object-top transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20" />
              <span className="absolute bottom-4 left-4 text-lg sm:text-4xl leading-[normal] font-medium font-montserrat tracking-wider text-white uppercase">
                TOPS
              </span>
            </div>

            {/* Top Right: BOTTOMS */}
            <div className="group relative block mt-6.5 h-60 md:h-96 overflow-hidden bg-[#E5E0D5] md:col-span-3">
              <Image
                src="/assets/images/bottoms.png"
                alt="Bottoms collection"
                fill
                sizes="(max-width: 768px) 100vw, 25vw"
                className="object-cover object-top transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20" />

              <span className="absolute bottom-4 left-4 text-lg sm:text-4xl leading-[normal] font-medium font-montserrat tracking-wider text-white uppercase">
                BOTTOMS
              </span>
            </div>

            {/* Bottom Right Editorial Copy */}
            <div className="flex items-center md:col-span-7 md:pt-2">
              <p className="max-w-2xl text-sm leading-relaxed text-text-primary">
                Explore POSHAK, your destination for timeless fashion and
                effortless shopping. Discover carefully curated collections,
                quality fabrics, and versatile styles, all in one place. Find
                your perfect look for every occasion with ease.
              </p>
            </div>
          </div>
        </section>

        {/* 3. Men's / Women's / Kids' Collection 2026 */}
        <section className="py-10">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
            <div className="flex flex-col  md:col-span-7">
              <h2 className="mb-5 text-2xl font-medium font-montserrat tracking-wide text-black uppercase sm:text-[2.5rem]">
                MEN&apos;S / WOMEN&apos;S / KIDS&apos;
                <br />
                COLLECTION 2026
              </h2>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* OUTWEAR */}
                <div>
                  <div className="group relative block h-72 overflow-hidden bg-[#E5E0D5] md:h-112">
                    <Image
                      src="/assets/images/outwear.png"
                      alt="Outwear collection"
                      fill
                      sizes="(max-width: 640px) 100vw, 28vw"
                      className="object-cover object-top transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/55 to-transparent" />
                    <span className="absolute bottom-4 left-4 text-lg sm:text-4xl leading-[normal] font-medium font-montserrat tracking-wider text-white uppercase">
                      OUTWEAR
                    </span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2 text-base text-black font-medium">
                    <Link
                      href="/categories/jackets"
                      className="hover:underline"
                    >
                      Jacket
                    </Link>
                    <span>|</span>
                    <Link
                      href="/categories/t-shirts"
                      className="hover:underline"
                    >
                      T-shirts
                    </Link>
                    <span>|</span>
                    <Link href="/categories/pants" className="hover:underline">
                      Pants
                    </Link>
                  </div>
                </div>

                {/* ACCESSORIES */}
                <div>
                  <div className="group relative block h-72 overflow-hidden bg-[#E5E0D5] md:h-112">
                    <Image
                      src="/assets/images/accessories.png"
                      alt="Accessories collection"
                      fill
                      sizes="(max-width: 640px) 100vw, 28vw"
                      className="object-cover object-top transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/55 to-transparent" />
                    <span className="absolute bottom-4 left-4 text-lg sm:text-4xl leading-[normal] font-medium font-montserrat tracking-wider text-white uppercase">
                      ACCESSORIES
                    </span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2 text-base text-black font-medium">
                    <Link href="/categories/caps" className="hover:underline">
                      Caps
                    </Link>
                    <span>|</span>
                    <Link href="/categories/bags" className="hover:underline">
                      Bags
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Tall Card: EVERYDAY USUAL WEARS */}
            <div className="group relative block min-h-80 overflow-hidden bg-[#E5E0D5] md:col-span-5 mb-8">
              <Image
                src="/assets/images/everyday-wear.png"
                alt="Everyday usual wears"
                fill
                sizes="(max-width: 768px) 100vw, 42vw"
                className="object-cover object-top transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/65 via-black/10 to-transparent" />
              <div className="absolute right-5 bottom-5 text-right text-white">
                <p className="text-lg sm:text-4xl leading-[normal] font-medium font-montserrat tracking-wide uppercase">
                  EVERYDAY
                  <br />
                  USUAL WEARS
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Winter Collection, Bag & Footwear */}
        <section className="pt-4 pb-16">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
            {/* Left Tall Card: WINTER COLLECTION */}
            <div className="group relative block min-h-105 overflow-hidden bg-[#E5E0D5] md:col-span-5 md:row-span-2 md:min-h-150">
              <Image
                src="/assets/images/winter-collection.png"
                alt="Winter collection"
                fill
                sizes="(max-width: 768px) 100vw, 42vw"
                className="object-cover object-top transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/65 via-black/15 to-transparent" />
              <div className="absolute bottom-5 left-5 text-white">
                <p className="text-lg sm:text-4xl leading-[normal] font-medium font-montserrat tracking-wide uppercase">
                  WINTER
                  <br />
                  COLLECTION
                </p>
              </div>
            </div>

            {/* Middle Card: Bag */}
            <div className="group relative block h-72 overflow-hidden bg-[#E5E0D5] md:col-span-4 md:h-112">
              <Image
                src="/assets/images/leather-bag.png"
                alt="Leather bag"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
            </div>

            {/* Right Card: Footwear */}
            <div className="group relative block h-72 overflow-hidden bg-[#E5E0D5] md:col-span-3 md:h-112">
              <Image
                src="/assets/images/footwear.png"
                alt="Footwear collection"
                fill
                sizes="(max-width: 768px) 100vw, 25vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
            </div>

            {/* Bottom Right Copy */}
            <div className="flex items-center md:col-span-7 md:pt-2">
              <p className="max-w-2xl text-sm leading-relaxed text-text-primary">
                Explore POSHAK, your destination for timeless fashion and
                effortless shopping. Discover carefully curated collections,
                quality fabrics, and versatile styles, all in one place. Find
                your perfect look for every occasion with ease.
              </p>
            </div>
          </div>
        </section>
      </Container>
    </>
  );
};

export default page;
