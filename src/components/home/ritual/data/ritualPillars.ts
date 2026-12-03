export interface RitualFloatingAsset {
  id: string;
  image: string;
  alt: string;
  positionClass: string;
  wrapperClass: string;
  isScalloped?: boolean;
}

export const RITUAL_FLOATING_ASSETS: RitualFloatingAsset[] = [
  {
    id: "grooming",
    image: "/images/about/man-left.jpg",
    alt: "Morning skincare application",
    positionClass: "top-[6%] left-[3%] sm:top-[6%] sm:left-[9%] lg:left-[12%]",
    wrapperClass: "w-14 sm:w-20 lg:w-24 aspect-[4/5] rounded-full overflow-hidden",
  },
  {
    id: "flatlay",
    image: "/images/ritual/pillar-flatlay.jpg",
    alt: "Minimalist skincare flatlay on stone",
    positionClass: "top-[2%] right-[3%] sm:top-[4%] sm:right-[9%] lg:right-[12%]",
    wrapperClass: "w-16 sm:w-24 lg:w-28 aspect-[4/3] rounded-md overflow-hidden",
  },
  {
    id: "dropper",
    image: "/images/ritual/pillar-dropper.jpg",
    alt: "Serum dropper skincare detail",
    positionClass:
      "top-[46%] left-[4%] sm:top-[42%] sm:left-[16%] lg:left-[21%]",
    wrapperClass: "w-16 sm:w-22 lg:w-24 aspect-square overflow-hidden",
    isScalloped: true,
  },
  {
    id: "botanical",
    image: "/images/ritual/pillar-botanical.jpg",
    alt: "Botanical citrus and amber serum bottle",
    positionClass:
      "bottom-[16%] right-[4%] sm:bottom-[18%] sm:right-[14%] lg:right-[18%]",
    wrapperClass: "w-16 sm:w-22 lg:w-24 aspect-square rounded-full overflow-hidden",
  },
];
