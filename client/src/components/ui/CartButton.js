"use client";
import { ShoppingCart } from "lucide-react";
import Link from "next/link";
import React from "react";
import { useSelector } from "react-redux";

const CartButton = () => {
  const { products } = useSelector((state) => state.cart);

  return (
    <Link href={`/cart`} className="p-2 relative">
      <ShoppingCart className="text-black" />
      <span className="absolute bottom-0 right-0 text-xs bg-red-600 rounded-full text-white px-1">
        {products.length}
      </span>
    </Link>
  );
};

export default CartButton;
