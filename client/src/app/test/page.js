"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSelector, useDispatch } from "react-redux";
import { useRouter } from "next/navigation";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, A11y } from "swiper/modules";
import "swiper/css";

import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  ShoppingCart,
} from "lucide-react";

import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/shop/SectionHeading";

import {
  increment,
  decrement,
  incrementByAmount,
} from "@/redux/features/counterSlice";

import { toggleWishlist, addToCart } from "@/redux/features/cartSlice";

import { MENS_COLLECTION_DROP } from "@/data/categoriesData";

function formatPriceNPR(price) {
  const numeric = Number(price) || 0;
  return `NPR ${numeric.toLocaleString("en-IN")}`;
}

const TestPage = ({
  products = MENS_COLLECTION_DROP,
  onAddToCart,
  ctaLabel = "",
  ctaHref = "",
  cardClassName = "border-[#e6dec8] bg-[#f8f3e6]",
  prevAriaLabel = "Previous products",
  nextAriaLabel = "Next products",
  className = "",
}) => {
  const wishlists = useSelector((state) => state.cart.wishlists);
  const produclists = useSelector((state) => state.cart.products);
  const [swiperInstance, setSwiperInstance] = useState(null);

  const prevRef = useRef(null);
  const nextRef = useRef(null);

  const dispatch = useDispatch();
  const router = useRouter();

  const { value } = useSelector((state) => state.counter);
  const { isAuth } = useSelector((state) => state.auth);

  // Individual product states
  const [quantities, setQuantities] = useState({});

  // Authentication check and Swiper navigation
  useEffect(() => {
    if (!isAuth) {
      router.push("/login");
      return;
    }

    if (!swiperInstance || !prevRef.current || !nextRef.current) {
      return;
    }

    swiperInstance.params.navigation.prevEl = prevRef.current;
    swiperInstance.params.navigation.nextEl = nextRef.current;

    swiperInstance.navigation.destroy();
    swiperInstance.navigation.init();
    swiperInstance.navigation.update();
  }, [isAuth, swiperInstance, router]);

  // Get product quantity
  const getQuantity = (productId) => {
    return quantities[productId] ?? 1;
  };

  // Decrease quantity
  const decreaseQty = (productId) => {
    setQuantities((prev) => ({
      ...prev,
      [productId]: Math.max((prev[productId] ?? 1) - 1, 1),
    }));
  };

  // Increase quantity
  const increaseQty = (productId) => {
    setQuantities((prev) => ({
      ...prev,
      [productId]: (prev[productId] ?? 1) + 1,
    }));
  };

  // Wishlist handler
  const handleWishlist = (product) => {
    console.log("button clicked fav");
    dispatch(toggleWishlist(product));
  };

  // Add to cart handler
  const handleAddToCart = (product) => {
    const productId = product.id;

    dispatch(
      addToCart({
        ...product,
        quantity: getQuantity(productId),
      }),
    );
  };
  // Handle View Cart
  const handleViewCart = () => {
    router.push("/cart");
  };

  if (!products?.length) return null;

  return (
    <Container className="mt-20">
      {/* Redux Counter Test */}
      <section className="mb-10 space-y-3">
        <label className="text-black">{value}</label>

        <button
          className="block text-black outline"
          onClick={() => dispatch(increment())}
        >
          Click me for increment
        </button>

        <button
          className="block text-black outline"
          onClick={() => dispatch(decrement())}
        >
          Click me for decrement
        </button>

        <button
          className="block text-black outline"
          onClick={() => dispatch(incrementByAmount(5))}
        >
          Click me for increment by 5
        </button>
      </section>

      {/* Product Carousel */}
      <div className="space-y-14">
        <section id="mens-collection-drop" className="space-y-4">
          <SectionHeading
            id="mens-drop-heading"
            title="Test's Collection Drop"
          />

          <div className="relative">
            {/* Previous Navigation */}
            <button
              ref={prevRef}
              type="button"
              aria-label={prevAriaLabel}
              className="absolute top-1/2 left-3.5 z-20 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#e5dfd5] bg-white text-[#2b2118] shadow-sm transition-colors hover:border-[#8B5B2A] disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            {/* Swiper */}
            <Swiper
              modules={[Navigation, A11y]}
              spaceBetween={16}
              slidesPerView={1.2}
              breakpoints={{
                640: {
                  slidesPerView: 2,
                  spaceBetween: 16,
                },
                1024: {
                  slidesPerView: 4,
                  spaceBetween: 16,
                },
              }}
              onSwiper={setSwiperInstance}
            >
              {products.map((product) => {
                const productId = product.id ?? product._id;
                const qty = getQuantity(productId);
                const isWishListed = wishlists.some(
                  (item) => item.id == product.id,
                );
                const isAddedToCart = produclists.some(
                  (item) => (item.id ?? item._id) === productId,
                );

                return (
                  <SwiperSlide
                    key={productId ?? product.name}
                    className="!h-auto"
                  >
                    <article
                      className={`group flex h-full flex-col justify-between border border-[#e5dfd5] bg-white transition-shadow hover:shadow-sm ${cardClassName} ${className}`}
                    >
                      {/* Product Image Container */}
                      <div className="relative aspect-square w-full overflow-hidden bg-[#f5f2ed]">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                          className="border border-bg-oat object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        />

                        {/* Wishlist Button */}
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => handleWishlist(product)}
                          aria-label={
                            isWishListed
                              ? "Remove from wishlist"
                              : "Add to wishlist"
                          }
                          aria-pressed={isWishListed}
                          className="absolute top-2.5 right-2.5 z-10 h-7 w-7 rounded-full border border-[#e5dfd5] bg-white/95 p-0 text-ink-dark hover:bg-white"
                        >
                          <Heart
                            className={`h-4 w-4 transition-colors ${
                              isWishListed
                                ? "fill-red-500 text-red-500"
                                : "fill-transparent text-gray-500"
                            }`}
                          />
                        </Button>
                      </div>

                      {/* Product Details */}
                      <div className="space-y-3 bg-bg-sand p-3">
                        {/* Title, Price and Quantity */}
                        <div className="mb-3 flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <h3 className="truncate text-sm font-medium text-ink-dark">
                              {product.name}
                            </h3>

                            <p className="mt-0.5 text-xs text-ink-salt">
                              {formatPriceNPR(product.price)}
                            </p>
                          </div>

                          {/* Quantity Stepper */}
                          <div className="flex shrink-0 items-center gap-1">
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => decreaseQty(productId)}
                              disabled={qty <= 1}
                              aria-label="Decrease quantity"
                              className="h-5 w-5 rounded-[3px] border-[#d6cfc4] bg-white p-0 text-ink-dark hover:bg-[#efeae1] hover:text-ink-dark"
                            >
                              <Minus className="h-3 w-3" />
                            </Button>

                            <span className="w-4 text-center text-xs font-medium text-ink-dark">
                              {qty}
                            </span>

                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => increaseQty(productId)}
                              aria-label="Increase quantity"
                              className="h-5 w-5 rounded-[3px] border-[#d6cfc4] bg-white p-0 text-ink-dark hover:bg-[#efeae1] hover:text-ink-dark"
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>

                        {/* Add To Cart Button */}
                        {isAddedToCart ? (
                          <Button
                            type="button"
                            variant="brand"
                            size="sm"
                            fullWidth
                            icon={ShoppingCart}
                            iconPosition="left"
                            onClick={handleViewCart}
                            className="rounded-[4px] py-2 text-xs font-medium"
                          >
                            View Cart
                          </Button>
                        ) : (
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            fullWidth
                            icon={ShoppingCart}
                            iconPosition="left"
                            onClick={() => handleAddToCart(product)}
                            className="rounded-[4px] border-[#d6cfc4] bg-surface-light py-2 text-xs font-medium tracking-[0.02em] text-ink-dark hover:border-accent hover:bg-accent hover:text-white"
                          >
                            Add To Cart
                          </Button>
                        )}
                      </div>
                    </article>
                  </SwiperSlide>
                );
              })}
            </Swiper>

            {/* Next Navigation */}
            <button
              ref={nextRef}
              type="button"
              aria-label={nextAriaLabel}
              className="absolute top-1/2 right-3.5 z-20 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#e5dfd5] bg-white text-[#2b2118] shadow-sm transition-colors hover:border-[#8B5B2A] disabled:opacity-40"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* CTA Button */}
          {ctaLabel && ctaHref && (
            <div className="mt-6 flex justify-center">
              <Link href={ctaHref}>
                <Button
                  type="button"
                  variant="brand"
                  size="md"
                  className="rounded-[6px] border-none bg-accent-warm px-5 py-2 text-xs font-medium hover:bg-accent"
                >
                  {ctaLabel}
                </Button>
              </Link>
            </div>
          )}
        </section>
      </div>
    </Container>
  );
};

export default TestPage;
