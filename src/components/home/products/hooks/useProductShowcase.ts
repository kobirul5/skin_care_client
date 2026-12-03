"use client";

import { useMemo, useState } from "react";
import {
  FEATURED_PRODUCTS,
  type ProductCategory,
} from "../data/featuredProducts";

export function useProductShowcase() {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>("All");
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);

  const filteredProducts = useMemo(() => {
    if (activeCategory === "All") {
      return FEATURED_PRODUCTS;
    }
    return FEATURED_PRODUCTS.filter(
      (product) => product.category === activeCategory,
    );
  }, [activeCategory]);

  const toggleWishlist = (id: string) => {
    setWishlistIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return {
    activeCategory,
    setActiveCategory,
    filteredProducts,
    wishlistIds,
    toggleWishlist,
  };
}
