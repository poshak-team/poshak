"use client";

import { useState } from "react";
import Image from "next/image";
import { Heart, Minus, Plus, ShoppingCart } from "lucide-react";
import Button from "@/components/ui/Button";

function formatPriceNPR(price) {
  const numeric = Number(price) || 0;
  return `NPR ${numeric.toLocaleString("en-IN")}`;
}
function ProductCard({
  product,
  onAddToCart,
  onToggleWishlist,
  className = "",
}) {
  const [qty, setQty] = useState(1);
  const [wishlisted, setWishlisted] = useState(Boolean(product?.wishlisted));

  if (!product) return null;

  const decreaseQty = () => setQty((prev) => (prev > 1 ? prev - 1 : 1));
  const increaseQty = () => setQty((prev) => prev + 1);

  const handleWishlist = () => {
    const next = !wishlisted;
    setWishlisted(next);
    if (onToggleWishlist) {
      onToggleWishlist(product, next);
    }
  };

  const handleAddToCart = () => {
    if (onAddToCart) {
      onAddToCart({ ...product, quantity: qty });
    }
  };

  return (
    <article
      className={`group flex flex-col justify-between border border-[#e5dfd5] bg-white transition-shadow hover:shadow-sm ${className}`}
    >
      {/* Product Image Container */}
      <div className="relative aspect-[4/4] w-full overflow-hidden bg-[#f5f2ed]">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.02] border border-bg-oat"
        />

        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={handleWishlist}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={wishlisted}
          className="absolute top-2.5 right-2.5 z-10 h-7 w-7 rounded-full border border-[#e5dfd5] bg-white/95 p-0 text-ink-dark hover:bg-white"
        >
          <Heart
            className={`h-3.5 w-3.5 ${
              wishlisted ? "fill-accent text-accent" : "text-ink-dark"
            }`}
          />
        </Button>
      </div>
      <div className="p-3 bg-bg-sand">
        {/* Title, Price & Quantity Stepper */}
        <div className="mb-3 flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="truncate text-sm font-medium text-ink-dark">
              {product.name}
            </h3>
            <p className="mt-0.5 text-xs text-ink-salt">
              {formatPriceNPR(product.price)}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-1">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={decreaseQty}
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
              onClick={increaseQty}
              aria-label="Increase quantity"
              className="h-5 w-5 rounded-[3px] border-[#d6cfc4] bg-white p-0 text-ink-dark hover:bg-[#efeae1] hover:text-ink-dark"
            >
              <Plus className="h-3 w-3" />
            </Button>
          </div>
        </div>
        {/* Add To Cart Button */}
        <Button
          type="button"
          variant="outline"
          size="sm"
          fullWidth
          icon={ShoppingCart}
          iconPosition="left"
          onClick={handleAddToCart}
          className="rounded-[4px] border-[#d6cfc4] bg-surface-light py-2 text-xs font-medium tracking-[0.02em] text-ink-dark hover:border-accent hover:bg-accent hover:text-white"
        >
          Add To Cart
        </Button>
      </div>
    </article>
  );
}

export default ProductCard;
