import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function QuoteFab() {
  return (
    <Link
      href="/contact#devis"
      aria-label="Demander un devis"
      className="group fixed bottom-4 right-4 z-50 inline-flex items-center gap-2 overflow-hidden rounded-full border border-blue-300/30 bg-[#21406d]/95 px-5 py-3.5 text-sm font-bold uppercase tracking-[0.08em] text-white shadow-[0_14px_40px_rgba(6,20,46,0.45)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-blue-300/50 hover:bg-[#2c548e] md:hidden"
    >
      <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

      <span className="relative">
        Demander un devis
      </span>

      <ArrowUpRight
        size={15}
        className="relative transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </Link>
  );
}
