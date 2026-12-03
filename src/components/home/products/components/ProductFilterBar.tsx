"use client";

import { PRODUCT_CATEGORIES, type ProductCategory } from "../data/featuredProducts";

interface ProductFilterBarProps {
  activeCategory: ProductCategory;
  onSelectCategory: (category: ProductCategory) => void;
}

export default function ProductFilterBar({
  activeCategory,
  onSelectCategory,
}: ProductFilterBarProps) {
  return (
    <div className="mb-8 flex flex-wrap items-center gap-2">
      {PRODUCT_CATEGORIES.map((category) => {
        const isActive = activeCategory === category;
        return (
          <button
            key={category}
            type="button"
            onClick={() => onSelectCategory(category)}
            className={`rounded-full px-4 py-1.5 text-xs font-medium tracking-wide transition-all duration-200 ${
              isActive
                ? "bg-[#672306] text-[#fdf2ea] shadow-sm"
                : "border border-[#2b1810]/12 bg-[#faf7f5] text-[#6e5a52] hover:border-[#672306]/35 hover:text-[#2b1810]"
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
