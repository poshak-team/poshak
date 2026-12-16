"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/shop/SectionHeading";
import ProductCarousel from "@/components/shop/ProductCarousel";

import {
  QUICK_CATEGORIES,
  NEW_ARRIVALS,
  MENS_COLLECTION_DROP,
  WOMENS_COLLECTION_DROP,
  KIDS_COLLECTION_DROP,
  CAPS_AND_BAGS_ITEMS,
  FLAGSHIP_STORES,
  OUR_SERVICES,
} from "@/data/categoriesData";

function CategoriesPage() {
  const [activeAccessoryTab, setActiveAccessoryTab] = useState("caps");

  const handleAddToCart = (item) => {
    console.log("Added to cart:", item);
  };

  const handleToggleWishlist = (product, isWishlisted) => {
    console.log("Wishlist:", product.name, isWishlisted);
  };

  return (
    <Container>
      <div className="space-y-14">
        {/* Categories Banner Section */}
        <section className="relative mt-6 flex min-h-[15.625rem] w-full flex-col items-center justify-between overflow-hidden border border-[#e5dfd5] bg-[#dfd4c5] sm:h-56 sm:flex-row sm:justify-center sm:min-h-0 md:h-[22.5rem]">
          <div className="relative z-10 px-4 pt-6 text-center sm:pt-0">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-ink-black sm:text-[20px]">
              NEW SEASON, NEW YOU
            </p>
            <h1 className="mt-1.5 font-playfair text-2xl font-normal uppercase tracking-[0.06em] text-ink-black sm:text-3xl md:text-[60px] md:leading-none">
              POSHAK COLLECTION
            </h1>
          </div>

          <div className="pointer-events-none relative mx-auto mt-3 h-36 w-[90%] sm:absolute sm:inset-y-0 sm:right-2 sm:mx-0 sm:mt-0 sm:h-full sm:w-[46%] md:right-4 md:w-[40%]">
            <Image
              src="/assets/images/banner/categories-banner.png"
              alt="Poshak Collection Models"
              fill
              preload
              sizes="(max-width: 640px) 90vw, (max-width: 1024px) 46vw, 40vw"
              className="object-contain object-bottom sm:object-bottom-right"
            />
          </div>
        </section>

        {/* QUICK CATEGORIES SECTION */}
        <section aria-label="Shop by Category" className="w-full">
          <div className="flex gap-3 overflow-x-auto pb-2 sm:grid sm:grid-cols-5 sm:gap-5 sm:overflow-visible sm:pb-0 md:gap-8">
            {QUICK_CATEGORIES.map((category) => (
              <Link
                key={category.id}
                href={category.href}
                className="group flex min-w-[6.5rem] shrink-0 flex-col items-center text-center sm:min-w-0"
              >
                <div className="relative aspect-square w-full max-w-[7.5rem] overflow-hidden rounded-[.375rem] border border-[#e5dfd5] bg-white p-2 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:border-accent">
                  <div className="relative h-full w-full overflow-hidden rounded-[4px] bg-bg-main">
                    <Image
                      src={category.image}
                      alt={category.label}
                      fill
                      sizes="(max-width: 640px) 104px, 120px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                </div>

                <span className="mt-2 text-xs font-normal text-ink-black transition-colors group-hover:text-accent">
                  {category.label}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* 1. New Arrivals Carousel */}
        <section id="new-arrivals" className="space-y-4">
          <SectionHeading
            id="new-arrivals-heading"
            title="New Arrivals"
            subtitle="Limited-Time Offer"
            href="/new-arrivals"
            linkLabel="View All"
          />

          <ProductCarousel
            products={NEW_ARRIVALS}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            ctaLabel="View All Flash Deals"
            ctaHref="/flash-deals"
          />
        </section>

        {/* 2. Summer Sale Banner */}
        <section
          aria-labelledby="summer-sale-heading"
          className="flex flex-col items-center justify-between gap-6 rounded-[10px] bg-[#e6dfd3] p-5 md:flex-row md:gap-8 md:p-6"
        >
          <div className="w-full space-y-2 text-left md:w-auto md:shrink-0 md:pl-4">
            <p className="text-xl sm:text-3xl font-normal text-ink-black">
              Limited-Time Offer
            </p>
            <h2
              id="summer-sale-heading"
              className="text-2xl font-playfair uppercase tracking-[0.04em] text-[#1c1917] sm:text-4xl"
            >
              SUMMER SALE
            </h2>
            <p className="text-xs font-normal text-ink-dark font-poppins">
              Up to 50% OFF
            </p>
            <div className="pt-2">
              <Link href="/flash-deals">
                <Button
                  type="button"
                  variant="brand"
                  size="sm"
                  className="rounded-[4px] border-none bg-accent-warm px-4 py-2 text-xs font-medium uppercase tracking-wider text-white hover:bg-accent"
                >
                  SHOP SALE
                </Button>
              </Link>
            </div>
          </div>

          <div className="relative h-44 w-full overflow-hidden rounded-[8px] bg-[#b7b0a2] sm:h-52 md:h-56 md:w-[66%] md:max-w-[46.25rem]">
            <Image
              src="/assets/images/banner/summer-sale-banner.png"
              alt="Summer Sale graphic tees collection"
              fill
              sizes="(max-width: 768px) 100vw, 740px"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/25" />
          </div>
        </section>

        {/* 3. Men's Collection Drop Carousel */}
        <section id="mens-collection-drop" className="space-y-4">
          <SectionHeading
            id="mens-drop-heading"
            title="Men's Collection Drop"
          />

          <ProductCarousel
            products={MENS_COLLECTION_DROP}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            ctaLabel="View All Men's Wear"
            ctaHref="/mens-wear"
            prevAriaLabel="Previous men's collection items"
            nextAriaLabel="Next men's collection items"
          />
        </section>

        {/* 4. Women's Collection Drop Carousel */}
        <section id="womens-collection-drop" className="space-y-4">
          <SectionHeading
            id="womens-drop-heading"
            title="Women's Collection Drop"
          />

          <ProductCarousel
            products={WOMENS_COLLECTION_DROP}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            ctaLabel="View All Women's Wear"
            ctaHref="/womens-wear"
            prevAriaLabel="Previous women's collection items"
            nextAriaLabel="Next women's collection items"
          />
        </section>

        {/* 5. Kids' Collection Drop Carousel */}
        <section id="kids-collection-drop" className="space-y-4">
          <SectionHeading
            id="kids-drop-heading"
            title="Kids' Collection Drop"
          />

          <ProductCarousel
            products={KIDS_COLLECTION_DROP}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            ctaLabel="View All Kids Wear"
            ctaHref="/kids-wear"
            prevAriaLabel="Previous kids collection items"
            nextAriaLabel="Next kids collection items"
          />
        </section>

        {/* 6. Caps & Bags Toggleable Section */}
        <section id="caps-and-bags" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              className="flex items-center gap-2"
              role="tablist"
              aria-label="Accessory categories"
            >
              <Button
                type="button"
                role="tab"
                aria-selected={activeAccessoryTab === "caps"}
                variant={activeAccessoryTab === "caps" ? "brand" : "outline"}
                size="sm"
                onClick={() => setActiveAccessoryTab("caps")}
              >
                Caps
              </Button>
              <Button
                type="button"
                role="tab"
                aria-selected={activeAccessoryTab === "bags"}
                variant={activeAccessoryTab === "bags" ? "brand" : "outline"}
                size="sm"
                onClick={() => setActiveAccessoryTab("bags")}
              >
                Bags
              </Button>
            </div>

            <Link
              href={`/caps-and-bags?tab=${activeAccessoryTab}`}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#2b2118] transition-colors hover:text-[#8B5B2A]"
            >
              <span>View All</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <ProductCarousel
            products={CAPS_AND_BAGS_ITEMS[activeAccessoryTab]}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            prevAriaLabel="Previous collection items"
            nextAriaLabel="Next collection items"
          />
        </section>

        {/* 7. Flagship Stores */}
        <section
          id="flagship-stores"
          aria-labelledby="flagship-stores-heading"
          className="space-y-4"
        >
          <SectionHeading
            id="flagship-stores-heading"
            title="FLAGSHIP STORES"
          />

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {FLAGSHIP_STORES.map((store) => (
              <article
                key={store.id}
                className="flex flex-col overflow-hidden rounded-[10px] border border-[#d6cbb9] bg-[#e9e0d2] p-3"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[6px] bg-[#d8cfc2]">
                  <Image
                    src={store.image}
                    alt={`${store.city} flagship store - ${store.address}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-center"
                  />
                </div>

                <div className="mt-3 font-poppins flex items-end justify-between gap-3 px-0.5 pb-0.5">
                  <h3 className="text-base font-medium  uppercase tracking-[0.04em] text-[#1c1917] sm:text-[20px]">
                    {store.city}
                  </h3>

                  <div className="text-right text-sm sm:text-base leading-snug text-[#3d332a]">
                    <p>{store.address}</p>
                    <p className="mt-0.5">{store.phone}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 8. Our Services */}
        <section
          id="our-services"
          aria-labelledby="our-services-heading"
          className="py-6 text-center"
        >
          <div className="mx-auto max-w-2xl space-y-2">
            <h2
              id="our-services-heading"
              className="text-xl font-poppins font-semibold uppercase tracking-[0.04em] text-[#111111] sm:text-4xl"
            >
              OUR SERVICES
            </h2>
            <p className="text-sm font-medium text-[#1c1917] sm:text-xl">
              Effortless Shopping Experience
            </p>
            <p className="pt-1 text-xs leading-relaxed text-[#2b2118] sm:text-sm">
              You can now shop your favorite style directly on Instagram and
              Facebook. Just browse our page, choose the looks you love, and
              send us a direct message to place your order. We&apos;ll handle
              everything from there, making sure your clothes are delivered
              quickly and right to your door.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-6">
            {OUR_SERVICES.map((service) => (
              <div
                key={service.id}
                className="flex flex-col items-center text-center"
              >
                <div className="relative flex h-20 w-20 items-center justify-center overflow-hidden bg-[#181818]">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="80px"
                    className="object-contain p-2"
                  />
                </div>

                <h3 className="mt-4 text-sm font-poppins font-semibold uppercase tracking-[0.04em] text-ink-dark">
                  {service.title}
                </h3>
                <p className="mt-1 max-w-[240px] text-sm font-poppins leading-relaxed text-ink-black">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </Container>
  );
}
export default CategoriesPage;
