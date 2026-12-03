import Link from "next/link";

const FOOTER_COLUMNS = [
  {
    heading: "Categories",
    links: [
      { label: "Cleansers", href: "/coming-soon" },
      { label: "Serums", href: "/coming-soon" },
      { label: "Moisturizers", href: "/coming-soon" },
      { label: "Recovery Drops", href: "/coming-soon" },
    ],
  },
  {
    heading: "Menu",
    links: [
      { label: "Home", href: "/#hero" },
      { label: "Our Story", href: "/#about" },
      { label: "Routine", href: "/#ritual" },
      { label: "FAQ", href: "/#faq" },
    ],
  },
  {
    heading: "Skin Goals",
    links: [
      { label: "Barrier Repair", href: "/#craft" },
      { label: "Daily Hydration", href: "/#ritual" },
      { label: "Matte Balance", href: "/#products" },
      { label: "Post-Shave Calm", href: "/#faq" },
    ],
  },
  {
    heading: "Connect",
    links: [
      { label: "Instagram", href: "/coming-soon" },
      { label: "TikTok", href: "/coming-soon" },
      { label: "Customer Care", href: "/coming-soon" },
      { label: "Journal", href: "/coming-soon" },
    ],
  },
];

export default function FooterColumns() {
  return (
    <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:gap-12">
      {FOOTER_COLUMNS.map((column) => (
        <div key={column.heading} className="space-y-3.5">
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f7b99b]">
            {column.heading}
          </h3>
          <ul className="space-y-2">
            {column.links.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-xs text-[#fdf2ea]/75 transition-colors hover:text-[#f7b99b]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
