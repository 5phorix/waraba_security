import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Eye,
  ShieldCheck,
  UserCheck,
  LockKeyhole,
} from "lucide-react";

export const metadata: Metadata = {
  title: "À propos de WARABA SECURITY | Sécurité privée à Bourges",
  description:
    "Découvrez WARABA SECURITY, entreprise spécialisée dans la sécurité privée, le gardiennage et la surveillance à Bourges.",
  alternates: {
    canonical: "/a-propos",
  },
  openGraph: {
    title: "À propos de WARABA SECURITY",
    description:
      "Une approche fondée sur la vigilance, la prévention, la confiance, la discrétion et le professionnalisme.",
    type: "website",
  },
};

const values = [
  {
    icon: Eye,
    number: "01",
    title: "Vigilance",
    description:
      "Une présence attentive pour contribuer à la prévention des risques et à la sécurisation des espaces professionnels.",
  },
  {
    icon: ShieldCheck,
    number: "02",
    title: "Prévention",
    description:
      "Une approche orientée vers l'anticipation et l'identification des situations susceptibles de présenter un risque.",
  },
  {
    icon: UserCheck,
    number: "03",
    title: "Confiance",
    description:
      "Une posture professionnelle permettant de construire une relation claire et rassurante avec nos clients.",
  },
  {
    icon: LockKeyhole,
    number: "04",
    title: "Discrétion",
    description:
      "Une présence professionnelle qui s'intègre naturellement dans votre environnement, sans image agressive.",
  },
];

export default function AProposPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#050b14] text-white">
      {/* HERO */}
      <section className="relative border-b border-white/10">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-blue-600/10 blur-[140px]" />
          <div className="absolute right-0 top-20 h-[400px] w-[400px] rounded-full bg-cyan-500/5 blur-[130px]" />

          {/* Grille subtile */}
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
          <div className="grid items-end gap-12 lg:grid-cols-[1fr_0.45fr]">
            <div>
              <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-blue-400/20 bg-blue-500/5 px-4 py-2">
                <span className="h-2 w-2 rounded-full bg-blue-400" />

                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-200">
                  À propos
                </span>
              </div>

              <h1 className="max-w-5xl text-5xl font-semibold leading-[1.03] tracking-tight sm:text-6xl lg:text-8xl">
                La sécurité commence
                <span className="block text-blue-300">
                  par la confiance.
                </span>
              </h1>

              <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
                WARABA SECURITY est une entreprise spécialisée dans la
                sécurité privée, le gardiennage et la surveillance.
              </p>
            </div>

            <div className="lg:pb-2">
              <div className="border-l border-blue-400/30 pl-6">
                <p className="text-sm uppercase tracking-[0.18em] text-slate-500">
                  Notre philosophie
                </p>

                <p className="mt-4 text-lg leading-8 text-slate-300">
                  Vigilance, prévention, confiance, discrétion et
                  professionnalisme sont au cœur de notre approche.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
        <div className="grid gap-14 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">
              WARABA SECURITY
            </p>

            <div className="mt-5 h-px w-16 bg-blue-400/60" />
          </div>

          <div>
            <h2 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              Une approche professionnelle de la sécurité privée.
            </h2>

            <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-400">
              Notre approche est fondée sur la vigilance, la prévention,
              la confiance, la discrétion et le professionnalisme afin de
              proposer des prestations adaptées à chaque environnement.
            </p>

            <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-400">
              L'objectif est de contribuer à la sécurisation des espaces
              professionnels tout en adoptant une présence attentive,
              professionnelle et intégrée à votre environnement.
            </p>
          </div>
        </div>
      </section>

      {/* VALEURS */}
      <section className="border-y border-white/10 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">
              Nos valeurs
            </p>

            <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
              Des principes simples,
              <span className="block text-slate-500">
                au cœur de notre manière d'agir.
              </span>
            </h2>
          </div>

          <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-2">
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <article
                  key={value.title}
                  className="group relative bg-[#07111f] p-8 transition duration-500 hover:bg-[#0a1728] sm:p-10"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-300 transition duration-300 group-hover:bg-blue-500/20">
                      <Icon size={22} strokeWidth={1.7} />
                    </div>

                    <span className="text-5xl font-semibold text-white/[0.04]">
                      {value.number}
                    </span>
                  </div>

                  <h3 className="mt-10 text-2xl font-semibold">
                    {value.title}
                  </h3>

                  <p className="mt-4 max-w-xl leading-7 text-slate-400">
                    {value.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* POSITIONNEMENT */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-24">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">
              Notre engagement
            </p>

            <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              Une présence professionnelle,
              <span className="block text-blue-300">
                sans image agressive.
              </span>
            </h2>
          </div>

          <div>
            <p className="text-lg leading-8 text-slate-400">
              La sécurité doit pouvoir s'intégrer naturellement à votre
              environnement. C'est pourquoi nous privilégions une posture
              professionnelle, rassurante et discrète.
            </p>

            <div className="mt-8 border-l border-blue-400/30 pl-6">
              <p className="text-base leading-7 text-slate-300">
                Notre objectif est de contribuer à la prévention des
                risques et à la sécurisation des espaces professionnels
                avec une approche adaptée au contexte de chaque
                prestation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden border-t border-white/10">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950 via-[#07111f] to-[#050b14]" />

        <div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-28">
          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">
                Parlons de votre besoin
              </p>

              <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
                Besoin d'une solution de sécurité adaptée ?
              </h2>

              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
                Présentez-nous votre environnement et votre besoin afin
                d'échanger sur une prestation adaptée.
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
