"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProductCard from "./components/ProductCard";
import ProductFilterBar from "./components/ProductFilterBar";
import { useProductShowcase } from "./hooks/useProductShowcase";

export default function Products() {
  const {
    activeCategory,
    setActiveCategory,
    filteredProducts,
    wishlistIds,
    toggleWishlist,
    bagIds,
    addToBag,
  } = useProductShowcase();

  return (
    <section id="products" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-serif text-3xl font-normal tracking-tight text-[#4e1a04] sm:text-4xl lg:text-[2.75rem]">
              Featured Products
            </h2>
          </div>

          <Link
            href="/coming-soon"
            className="group inline-flex items-center gap-2.5 self-start text-xs font-medium tracking-wide text-[#4e1a04] transition-colors hover:text-[#c87249] sm:self-auto"
          >
            <span>View all products</span>
            <span className="inline-flex size-7 items-center justify-center rounded-full bg-[#672306] text-[#fdf2ea] transition-transform duration-300 group-hover:translate-x-0.5">
              <ArrowRight className="size-3.5" />
            </span>
          </Link>
        </div>

        {/* Category Filter Pills */}
        <ProductFilterBar
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />

        {/* Responsive Product Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              index={index}
              isWishlisted={wishlistIds.includes(product.id)}
              isInBag={bagIds.includes(product.id)}
              onToggleWishlist={toggleWishlist}
              onAddToBag={addToBag}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
