export type ProductCategory = "All" | "Cleanser" | "Serum" | "Moisturizer";

export interface SkincareProduct {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<ProductCategory, "All">;
  tag: string;
  price: number;
  image: string;
  volume: string;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  "All",
  "Cleanser",
  "Serum",
  "Moisturizer",
];

export const FEATURED_PRODUCTS: SkincareProduct[] = [
  {
    id: "gentle-cleanser",
    name: "Nourishing Gel Cleanser",
    subtitle: "Oat & Botanical Purifier",
    category: "Cleanser",
    tag: "Daily Care",
    price: 34,
    image: "/images/products/cleanser.jpg",
    volume: "200 ml",
  },
  {
    id: "botanical-serum",
    name: "Citrus C Glow Serum",
    subtitle: "Brightening Active Drops",
    category: "Serum",
    tag: "Best Seller",
    price: 48,
    image: "/images/products/serum.jpg",
    volume: "50 ml",
  },
  {
    id: "recovery-elixir",
    name: "Barrier Recovery Drops",
    subtitle: "Peptide & Ceramide Complex",
    category: "Serum",
    tag: "Night Care",
    price: 54,
    image: "/images/products/recovery-drops.jpg",
    volume: "100 ml",
  },
  {
    id: "matte-moisturizer",
    name: "Daily Hydra Lotion",
    subtitle: "Weightless Matte Finish",
    category: "Moisturizer",
    tag: "Hydration",
    price: 42,
    image: "/images/products/moisturizer.jpg",
    volume: "120 ml",
  },
];
