"use client";

import { useSelector, useDispatch } from "react-redux";
import Image from "next/image";
import { Heart, ShoppingCart } from "lucide-react";

import { toggleWishlist } from "@/redux/features/cartSlice";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

const WishlistPage = () => {
  const dispatch = useDispatch();

  // Get wishlist products from Redux
  const wishlists = useSelector((state) => state.cart.wishlists);

  const formatPriceNPR = (price) => {
    return `NPR ${Number(price).toLocaleString("en-IN")}`;
  };

  return (
    <Container className="my-12">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-ink-dark">My Wishlist</h1>
        <p className="mt-2 text-sm text-gray-500">
          {wishlists.length} items in your wishlist
        </p>
      </div>

      {wishlists.length === 0 ? (
        <div className="py-20 text-center">
          <Heart className="mx-auto mb-4 h-12 w-12 text-gray-300" />

          <h2 className="text-lg font-semibold">Your wishlist is empty</h2>

          <p className="mt-2 text-sm text-gray-500">
            You haven't added any products to your wishlist yet.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {wishlists.map((product) => (
            <article
              key={product.id ?? product._id}
              className="group overflow-hidden border border-[#e5dfd5] bg-white"
            >
              {/* Product Image */}
              <div className="relative aspect-square overflow-hidden bg-[#f5f2ed]">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />

                {/* Remove from Wishlist */}
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => dispatch(toggleWishlist(product))}
                  aria-label="Remove from wishlist"
                  className="absolute top-2.5 right-2.5 z-10 h-8 w-8 rounded-full bg-white p-0"
                >
                  <Heart className="h-4 w-4 fill-red-500 text-red-500" />
                </Button>
              </div>

              {/* Product Details */}
              <div className="space-y-3 p-4">
                <div>
                  <h3 className="text-sm font-medium text-ink-dark">
                    {product.name}
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    {formatPriceNPR(product.price)}
                  </p>
                </div>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  fullWidth
                  icon={ShoppingCart}
                  iconPosition="left"
                >
                  Add To Cart
                </Button>
              </div>
            </article>
          ))}
        </div>
      )}
    </Container>
  );
};

export default WishlistPage;
