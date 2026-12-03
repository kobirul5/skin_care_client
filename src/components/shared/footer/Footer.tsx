import FooterColumns from "./components/FooterColumns";
import FooterWordmark from "./components/FooterWordmark";

export default function Footer() {
  return (
    <footer className="bg-[#672306] text-[#fdf2ea]">
      <div className="mx-auto max-w-7xl px-4 pt-14 pb-4 sm:px-8 sm:pt-16 lg:px-10">
        <FooterColumns />

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#fdf2ea]/15 pt-6 text-[11px] text-[#fdf2ea]/60 sm:flex-row sm:items-center">
          <p>© 2026 DERMÉA Skincare. All rights reserved.</p>
          <p>Formulated with clinical botanical precision.</p>
        </div>
      </div>

      <FooterWordmark />
    </footer>
  );
}
