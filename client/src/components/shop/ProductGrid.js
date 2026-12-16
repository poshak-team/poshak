"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import Button from "@/components/ui/Button";
import ProductCard from "@/components/shop/ProductCard";
import Link from "next/link";

const COLUMN_CLASSES = {
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-2 md:grid-cols-3 lg:grid-cols-4",
};

function ProductGrid({
  products = [],
  columns = 3,
  initialCount,
  stepCount = 6,
  showLoadMore = false,
  viewAllHref = "",
  onAddToCart,
  onToggleWishlist,
  className = "",
}) {
  const [visibleCount, setVisibleCount] = useState(
    initialCount ?? products.length,
  );

  const visibleProducts = products.slice(0, visibleCount);
  const hasMore = visibleCount < products.length;

  const handleLoadMore = () => {
    setVisibleCount((prev) => Math.min(prev + stepCount, products.length));
  };

  if (!products.length) {
    return (
      <div className="border border-[#e5dfd5] bg-white/70 py-10 text-center text-sm text-[#6e6259]">
        No products available in this collection yet.
      </div>
    );
  }

  return (
    <div className={className}>
      <div
        className={`grid gap-4 md:gap-5 ${COLUMN_CLASSES[columns] || COLUMN_CLASSES[3]}`}
      >
        {visibleProducts.map((product) => (
          <ProductCard
            key={product.id ?? product._id ?? product.name}
            product={product}
            onAddToCart={onAddToCart}
            onToggleWishlist={onToggleWishlist}
          />
        ))}
      </div>

      {/* Bottom Action: Load More or View All */}
      {showLoadMore && hasMore && (
        <div className="mt-8 flex justify-center">
          <Button
            type="button"
            variant="brand"
            size="sm"
            icon={ChevronDown}
            iconPosition="right"
            onClick={handleLoadMore}
          >
            Load More
          </Button>
        </div>
      )}

      {!showLoadMore && viewAllHref && (
        <div className="mt-7 flex justify-center">
          <Link href={viewAllHref}>
            <Button
              type="button"
              variant="brand"
              size="sm"
              icon={ChevronRight}
              iconPosition="right"
            >
              View All
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
}
export default ProductGrid;
