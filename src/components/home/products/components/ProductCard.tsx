"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Check, Heart, Plus } from "lucide-react";
import type { SkincareProduct } from "../data/featuredProducts";

interface ProductCardProps {
  product: SkincareProduct;
  index: number;
  isWishlisted: boolean;
  isInBag: boolean;
  onToggleWishlist: (id: string) => void;
  onAddToBag: (id: string) => void;
}

export default function ProductCard({
  product,
  index,
  isWishlisted,
  isInBag,
  onToggleWishlist,
  onAddToBag,
}: ProductCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.5,
        delay: index * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group flex flex-col"
    >
      {/* Visual Card */}
      <div className="relative overflow-hidden rounded-xl bg-[#f7f7f7] p-4 transition-shadow duration-300 group-hover:shadow-[0_14px_34px_rgba(43,24,16,0.08)]">
        {/* Top Tag + Wishlist */}
        <div className="relative z-10 flex items-center justify-between">
          <span className="rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-medium tracking-wide text-[#6e5a52] shadow-xs">
            {product.tag}
          </span>

          <button
            type="button"
            onClick={() => onToggleWishlist(product.id)}
            aria-label={
              isWishlisted
                ? `Remove ${product.name} from wishlist`
                : `Add ${product.name} to wishlist`
            }
            className={`inline-flex size-8 items-center justify-center rounded-full bg-white/90 transition-all hover:scale-105 ${
              isWishlisted ? "text-[#b83227]" : "text-[#6e5a52] hover:text-[#2b1810]"
            }`}
          >
            <Heart
              className="size-3.5"
              fill={isWishlisted ? "currentColor" : "none"}
            />
          </button>
        </div>

        {/* Product Image */}
        <div className="relative mx-auto mt-3 aspect-[3/4] w-full overflow-hidden rounded-lg">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 23vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </div>

        {/* Quick Add Pill */}
        <button
          type="button"
          onClick={() => onAddToBag(product.id)}
          className={`mt-3 flex w-full items-center justify-center gap-1.5 rounded-full py-2 text-[11px] font-medium tracking-wide transition-all duration-200 ${
            isInBag
              ? "bg-[#672306] text-[#fdf2ea]"
              : "bg-white text-[#2b1810] opacity-95 shadow-xs hover:bg-[#672306] hover:text-[#fdf2ea]"
          }`}
        >
          {isInBag ? (
            <>
              <Check className="size-3.5" />
              <span>Added to Bag</span>
            </>
          ) : (
            <>
              <Plus className="size-3.5" />
              <span>Add to Bag · {product.volume}</span>
            </>
          )}
        </button>
      </div>

      {/* Product Info Footer */}
      <div className="mt-3.5 flex items-baseline justify-between gap-2 px-0.5">
        <div>
          <h3 className="text-sm font-medium text-[#2b1810] transition-colors group-hover:text-[#672306]">
            {product.name}
          </h3>
          <p className="text-[11px] text-[#6e5a52]">{product.subtitle}</p>
        </div>
        <span className="shrink-0 text-sm font-semibold text-[#2b1810]">
          ${product.price.toFixed(2)}
        </span>
      </div>
    </motion.article>
  );
}
