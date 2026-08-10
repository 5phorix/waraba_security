"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, ShieldCheck } from "lucide-react";
import { useState } from "react";

const links = [
  { href: "/", label: "Accueil" },
  { href: "/services", label: "Services" },
  { href: "/a-propos", label: "À propos" },
  { href: "/contact", label: "Contact" },
];

function isActive(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname.startsWith(href);
}

export default function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#050a13]/80 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-[78px] items-center justify-between">
          {/* LOGO */}
          <Link
            href="/"
            className="group flex items-center gap-3"
            onClick={() => setMobileOpen(false)}
          >
            <div className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl border border-blue-300/20 bg-blue-500/10 transition duration-300 group-hover:border-blue-300/40 group-hover:bg-blue-500/15">
              <Image
                src="/logo.png"
                alt="WARABA SECURITY"
                width={42}
                height={42}
                className="h-9 w-9 object-contain"
                priority
              />
            </div>

            <div className="hidden sm:block">
              <div className="text-[15px] font-bold tracking-[0.08em] text-white">
                WARABA SECURITY
              </div>

              <div className="mt-0.5 flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.18em] text-slate-500">
                <span>Bourges</span>
                <span className="h-1 w-1 rounded-full bg-blue-400" />
                <span>Sécurité privée</span>
              </div>
            </div>
          </Link>

          {/* DESKTOP NAV */}
          <nav
            aria-label="Navigation principale"
            className="hidden items-center gap-1 md:flex"
          >
            {links.map((link) => {
              const active = isActive(pathname, link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`group relative rounded-full px-4 py-2.5 text-sm font-medium transition duration-300 ${
                    active
                      ? "text-white"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {active && (
                    <span className="absolute inset-0 -z-10 rounded-full bg-white/[0.06]" />
                  )}

                  <span>{link.label}</span>

                  <span
                    className={`absolute bottom-1.5 left-1/2 h-px -translate-x-1/2 bg-blue-300 transition-all duration-300 ${
                      active
                        ? "w-5 opacity-100"
                        : "w-0 opacity-0 group-hover:w-5 group-hover:opacity-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* DESKTOP CTA */}
          <div className="hidden md:flex">
            <Link
              href="/contact#devis"
              className="group inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-blue-500/10 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-white transition duration-300 hover:border-blue-300/40 hover:bg-blue-500/20"
            >
              Demander un devis

              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          {/* MOBILE BUTTON */}
          <button
            type="button"
            aria-label={
              mobileOpen
                ? "Fermer le menu"
                : "Ouvrir le menu"
            }
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((current) => !current)}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-200 transition hover:bg-white/[0.07] md:hidden"
          >
            {mobileOpen ? (
              <X size={21} strokeWidth={1.7} />
            ) : (
              <Menu size={21} strokeWidth={1.7} />
            )}
          </button>
        </div>

        {/* MOBILE MENU */}
        <div
          className={`overflow-hidden transition-all duration-300 md:hidden ${
            mobileOpen
              ? "max-h-[420px] pb-5 opacity-100"
              : "max-h-0 opacity-0"
          }`}
        >
          <nav
            aria-label="Navigation mobile"
            className="rounded-2xl border border-white/10 bg-white/[0.025] p-2"
          >
            {links.map((link) => {
              const active = isActive(pathname, link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-medium transition ${
                    active
                      ? "bg-white/[0.07] text-white"
                      : "text-slate-400 hover:bg-white/[0.04] hover:text-white"
                  }`}
                >
                  <span>{link.label}</span>

                  {active && (
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-300" />
                  )}
                </Link>
              );
            })}

            <div className="my-2 h-px bg-white/10" />

            <Link
              href="/contact#devis"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3.5 text-xs font-bold uppercase tracking-[0.08em] text-[#07111f] transition hover:bg-blue-100"
            >
              <ShieldCheck size={16} />
              Demander un devis
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
