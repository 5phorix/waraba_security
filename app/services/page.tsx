import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CalendarCheck,
  Eye,
  LockKeyhole,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Services de sécurité privée à Bourges | WARABA SECURITY",
  description:
    "Découvrez les services de WARABA SECURITY à Bourges : gardiennage, surveillance, sécurité des sites, sécurité événementielle, contrôle et prévention.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Services de sécurité privée à Bourges | WARABA SECURITY",
    description:
      "Des solutions de sécurité privée adaptées aux entreprises, commerces, bureaux, entrepôts, chantiers et événements.",
    type: "website",
  },
};

const services = [
  {
    number: "01",
    title: "Gardiennage",
    description:
      "Protection et surveillance des sites et locaux professionnels grâce à une présence attentive et professionnelle.",
    icon: ShieldCheck,
    points: [
      "Surveillance des locaux",
      "Présence préventive",
      "Protection des espaces professionnels",
    ],
  },
  {
    number: "02",
    title: "Surveillance",
    description:
      "Une présence attentive pour contribuer à la prévention des risques et à la sécurisation de votre environnement.",
    icon: Eye,
    points: [
      "Vigilance",
      "Prévention des risques",
      "Surveillance des espaces",
    ],
  },
  {
    number: "03",
    title: "Sécurité des sites",
    description:
      "Des solutions adaptées aux entreprises, commerces, entrepôts, bureaux, chantiers et autres sites professionnels.",
    icon: Building2,
    points: [
      "Entreprises",
      "Commerces et entrepôts",
      "Bureaux et chantiers",
    ],
  },
  {
    number: "04",
    title: "Sécurité événementielle",
    description:
      "Un accompagnement destiné à contribuer à la sécurisation des événements et à leur bon déroulement.",
    icon: CalendarCheck,
    points: [
      "Vigilance",
      "Prévention",
      "Accompagnement de l'événement",
    ],
  },
  {
    number: "05",
    title: "Contrôle et prévention",
    description:
      "Vigilance, contrôle des accès et prévention des situations susceptibles de présenter un risque.",
    icon: LockKeyhole,
    points: [
      "Contrôle des accès",
      "Vigilance",
      "Prévention",
    ],
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#050b14] text-white">
      {/* HERO */}
      <section className="relative border-b border-white/10">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-blue-600/10 blur-[140px]" />

          <div className="absolute right-0 top-20 h-[400px] w-[400px] rounded-full bg-cyan-500/5 blur-[130px]" />

          <div
            className="absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
              backgroundSize: "70px 70px",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 pb-24 pt-20 lg:px-8 lg:pb-32 lg:pt-28">
          <div className="max-w-5xl">
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-blue-400/20 bg-blue-500/5 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-blue-400" />

              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-200">
                Nos services
              </span>
            </div>

            <h1 className="text-5xl font-semibold leading-[1.03] tracking-tight sm:text-6xl lg:text-8xl">
              Des solutions de sécurité
              <span className="block text-blue-300">
                adaptées à votre environnement.
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
              WARABA SECURITY propose des prestations de sécurité privée,
              de gardiennage et de surveillance adaptées à votre contexte
              professionnel.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/contact#devis"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-bold uppercase tracking-[0.08em] text-[#07111f] transition duration-300 hover:bg-blue-100"
              >
                Demander un devis

                <ArrowRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/a-propos"
                className="inline-flex items-center justify-center rounded-full border border-white/15 px-7 py-4 text-sm font-semibold uppercase tracking-[0.08em] text-white transition duration-300 hover:border-white/30 hover:bg-white/5"
              >
                Découvrir WARABA SECURITY
              </Link>
            </div>
          </div>

          {/* QUICK VALUES */}
          <div className="mt-20 grid gap-4 border-t border-white/10 pt-8 sm:grid-cols-3">
            <div>
              <p className="text-sm font-semibold text-white">
                Vigilance
              </p>

              <p className="mt-1 text-sm leading-6 text-slate-400">
                Une présence attentive dans votre environnement.
              </p>
            </div>

            <div>
              <p className="text-sm font-semibold text-white">
                Prévention
              </p>

              <p className="mt-1 text-sm leading-6 text-slate-400">
                Une approche orientée vers l'anticipation des risques.
              </p>
            </div>

            <div>
              <p className="text-sm font-semibold text-white">
                Professionnalisme
              </p>

              <p className="mt-1 text-sm leading-6 text-slate-400">
                Une posture adaptée aux exigences professionnelles.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
        <div className="grid gap-14 lg:grid-cols-[0.65fr_1.35fr] lg:gap-20">
          {/* INTRO */}
          <div className="lg:sticky lg:top-24 lg:h-fit">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">
              Nos expertises
            </p>

            <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              Une réponse adaptée à chaque besoin.
            </h2>

            <p className="mt-6 leading-7 text-slate-400">
              Chaque environnement professionnel présente ses propres
              contraintes. Nos prestations sont pensées pour répondre
              aux besoins de surveillance, de protection et de prévention.
            </p>

            <div className="mt-8 h-px w-20 bg-blue-400/50" />

            <p className="mt-8 text-sm leading-6 text-slate-500">
              Découvrez les différentes prestations proposées par
              WARABA SECURITY.
            </p>
          </div>

          {/* SERVICE CARDS */}
          <div className="space-y-4">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.title}
                  className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.025] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-blue-400/30 hover:bg-white/[0.045] sm:p-9"
                >
                  {/* Decorative number */}
                  <span className="pointer-events-none absolute right-7 top-3 text-7xl font-bold text-white/[0.035]">
                    {service.number}
                  </span>

                  <div className="relative">
                    <div className="flex items-start gap-5">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/10 text-blue-300 transition duration-300 group-hover:bg-blue-500/20">
                        <Icon size={25} strokeWidth={1.7} />
                      </div>

                      <div className="pr-8">
                        <p className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-blue-300/70">
                          Service {service.number}
                        </p>

                        <h3 className="text-2xl font-semibold text-white">
                          {service.title}
                        </h3>

                        <p className="mt-3 max-w-xl leading-7 text-slate-400">
                          {service.description}
                        </p>
                      </div>
                    </div>

                    <div className="mt-7 grid gap-3 border-t border-white/10 pt-6 sm:grid-cols-3">
                      {service.points.map((point) => (
                        <div
                          key={point}
                          className="flex items-start gap-2 text-sm text-slate-300"
                        >
                          <CheckCircle2
                            size={16}
                            className="mt-0.5 shrink-0 text-blue-300"
                          />

                          <span>{point}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* APPROCHE */}
      <section className="border-y border-white/10 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">
                Notre approche
              </p>

              <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
                Une présence qui s'intègre à votre environnement.
              </h2>
            </div>

            <div>
              <p className="text-lg leading-8 text-slate-400">
                La sécurité repose aussi sur la manière dont elle est
                exercée. WARABA SECURITY privilégie une approche fondée
                sur la vigilance, la prévention, la confiance, la
                discrétion et le professionnalisme.
              </p>
            </div>
          </div>

          <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-4">
            {[
              {
                number: "01",
                title: "Observer",
                text: "Rester attentif à l'environnement.",
              },
              {
                number: "02",
                title: "Prévenir",
                text: "Contribuer à l'anticipation des risques.",
              },
              {
                number: "03",
                title: "Contrôler",
                text: "Participer au contrôle des accès.",
              },
              {
                number: "04",
                title: "Sécuriser",
                text: "Contribuer à la protection des espaces.",
              },
            ].map((item) => (
              <div
                key={item.number}
                className="bg-[#07111f] p-7 sm:p-8"
              >
                <span className="text-sm font-semibold text-blue-300">
                  {item.number}
                </span>

                <h3 className="mt-8 text-xl font-semibold">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-400">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950 via-[#07111f] to-[#050b14]" />

        <div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">
                Votre besoin
              </p>

              <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-6xl">
                Parlons de votre projet de sécurité.
              </h2>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                Présentez-nous votre environnement et votre besoin afin
                d'échanger sur une solution adaptée.
              </p>
            </div>

            <Link
              href="/contact#devis"
              className="group inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-bold uppercase tracking-[0.08em] text-[#07111f] transition duration-300 hover:bg-blue-100"
            >
              Demander un devis

              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

