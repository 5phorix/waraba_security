import Link from "next/link";
import {
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";

const navigation = [
  { href: "/", label: "Accueil" },
  { href: "/services", label: "Services" },
  { href: "/a-propos", label: "À propos" },
  { href: "/contact", label: "Contact" },
];

const legal = [
  {
    href: "/mentions-legales",
    label: "Mentions légales",
  },
  {
    href: "/politique-confidentialite",
    label: "Politique de confidentialité",
  },
];

export default function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-white/12 bg-[#0f1d33]">
      {/* Subtle glow */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[420px] w-[420px] rounded-full bg-blue-600/[0.07] blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* MAIN FOOTER */}
        <div className="grid gap-14 py-16 lg:grid-cols-[1.3fr_0.7fr_0.8fr] lg:py-20">
          {/* BRAND */}
          <div className="max-w-md">
            <Link
              href="/"
              className="group inline-flex items-center gap-3"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-300/20 bg-blue-500/10 transition duration-300 group-hover:border-blue-300/40 group-hover:bg-blue-500/15">
                <ShieldCheck
                  size={23}
                  strokeWidth={1.6}
                  className="text-blue-300"
                />
              </div>

              <div>
                <p className="text-[15px] font-bold tracking-[0.08em] text-white">
                  WARABA SECURITY
                </p>

                <p className="mt-0.5 text-xs font-medium uppercase tracking-[0.15em] text-slate-300">
                  Bourges • Sécurité privée
                </p>
              </div>
            </Link>

            <p className="mt-7 text-base leading-7 text-slate-200">
              Sécurité privée, gardiennage et surveillance.
              Une approche fondée sur la vigilance, la prévention,
              la confiance, la discrétion et le professionnalisme.
            </p>

            <Link
              href="/contact#devis"
              className="group mt-7 inline-flex items-center gap-2 text-base font-semibold text-white transition hover:text-blue-300"
            >
              Demander un devis

              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          {/* NAVIGATION */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-300">
              Navigation
            </p>

            <nav
              aria-label="Navigation du pied de page"
              className="mt-6 flex flex-col items-start gap-4"
            >
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-base text-slate-200 transition duration-200 hover:translate-x-1 hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* SERVICES / CTA */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-300">
              Nos activités
            </p>

            <ul className="mt-6 space-y-3 text-base text-slate-200">
              <li>Gardiennage</li>
              <li>Surveillance</li>
              <li>Sécurité des sites</li>
              <li>Sécurité événementielle</li>
              <li>Contrôle et prévention</li>
            </ul>
          </div>
        </div>

        {/* LEGAL BAR */}
        <div className="flex flex-col gap-5 border-t border-white/10 py-7 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-slate-300">
            © {new Date().getFullYear()} WARABA SECURITY. Tous droits réservés.
          </p>

          <nav
            aria-label="Informations légales"
            className="flex flex-wrap gap-x-5 gap-y-2"
          >
            {legal.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-slate-300 transition hover:text-slate-100"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
