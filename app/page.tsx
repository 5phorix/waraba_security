import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import QuoteForm from "@/components/quote-form";

const services = [
  {
    title: "Gardiennage",
    description: "Protection et surveillance des sites et locaux professionnels.",
  },
  {
    title: "Surveillance",
    description: "Une présence attentive pour contribuer à la prévention des risques.",
  },
  {
    title: "Sécurité des sites",
    description:
      "Solutions adaptées aux entreprises, commerces, entrepôts, bureaux, chantiers et sites professionnels.",
  },
  {
    title: "Sécurité événementielle",
    description: "Accompagnement pour contribuer à la sécurisation des événements.",
  },
  {
    title: "Contrôle et prévention",
    description: "Vigilance, contrôle des accès et prévention des situations à risque.",
  },
];

const sectors = [
  "Entreprises",
  "Commerces",
  "Entrepôts",
  "Sites industriels",
  "Bureaux",
  "Chantiers",
  "Événements",
  "Copropriétés",
];

const pillars = [
  {
    title: "Vigilance",
    text: "Une attention constante portée à votre environnement.",
  },
  {
    title: "Professionnalisme",
    text: "Une approche sérieuse et adaptée aux exigences de chaque mission.",
  },
  {
    title: "Réactivité",
    text: "Une organisation orientée vers les besoins du client.",
  },
  {
    title: "Discrétion",
    text: "Une présence professionnelle qui s'intègre naturellement à votre environnement.",
  },
];

const approach = [
  { number: "01", title: "Écouter", text: "Comprendre vos besoins." },
  { number: "02", title: "Analyser", text: "Identifier les contraintes et les risques." },
  { number: "03", title: "Proposer", text: "Construire une solution adaptée." },
  {
    number: "04",
    title: "Accompagner",
    text: "Assurer un suivi professionnel de la prestation.",
  },
];

export const metadata: Metadata = {
  title: "WARABA SECURITY | Votre sécurité. Notre vigilance.",
  description:
    "Des solutions professionnelles de sécurité, de gardiennage et de surveillance adaptées à vos besoins à Bourges.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "WARABA SECURITY | Votre sécurité. Notre vigilance.",
    description:
      "Sécurité privée, gardiennage et surveillance à Bourges pour entreprises, commerces, entrepôts, bureaux et événements.",
    type: "website",
    url: "https://waraba-security.fr",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "WARABA SECURITY",
  url: "https://waraba-security.fr",
  areaServed: ["Bourges", "Cher"],
  description:
    "Entreprise de sécurité privée, gardiennage et surveillance pour les professionnels.",
  serviceType: [
    "Gardiennage",
    "Surveillance",
    "Sécurité des sites",
    "Sécurité événementielle",
    "Contrôle et prévention",
  ],
};

export default function HomePage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <section className="container-shell section-gap">
        <div className="grid gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:items-center">
          <div className="stagger-in">
            <p className="inline-flex rounded-full border border-[#2b4e7f] bg-[#0e1a33] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#b6cdef]">
              Sécurité privée • Gardiennage • Surveillance
            </p>
            <h1 className="title-font mt-6 text-5xl leading-[0.95] text-white sm:text-6xl lg:text-7xl">
              WARABA SECURITY
            </h1>
            <p className="title-font mt-4 text-2xl text-[#cedef3] sm:text-3xl">
              Votre sécurité. Notre vigilance.
            </p>
            <p className="mt-6 max-w-2xl text-lg text-slate-300">
              Des solutions professionnelles de sécurité, de gardiennage et de
              surveillance adaptées à vos besoins.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact#devis"
                className="cta-shine rounded-full border border-[#426ba0] bg-[#123261] px-6 py-3 text-sm font-semibold uppercase tracking-[0.08em] text-white"
              >
                Demander un devis
              </Link>
              <Link
                href="/services"
                className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold uppercase tracking-[0.08em] text-white transition hover:bg-white/10"
              >
                Découvrir nos services
              </Link>
            </div>
          </div>

          <div className="stagger-in stagger-2 rounded-3xl border border-white/10 bg-[#0b1221] p-6 shadow-[0_30px_90px_rgba(1,7,20,0.5)]">
            <div className="relative overflow-hidden rounded-2xl">
              <Image
                src="/images/warsecur1.png"
                alt="Agent de securite WARABA dans un environnement professionnel"
                width={1366}
                height={1365}
                priority
                sizes="(min-width: 1024px) 44vw, 100vw"
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050b17]/65 via-transparent to-transparent" />
              <p className="absolute bottom-4 left-4 bg-[#081327]/55 px-3 py-1 text-xs tracking-[0.08em] text-slate-100">
                Présence professionnelle et rassurante
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-shell pb-4">
        <div className="grid gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-5 text-sm text-slate-200 sm:grid-cols-3 sm:p-6">
          <p>
            <span className="font-semibold text-white">Zone d&apos;intervention :</span>{" "}
            Bourges et département du Cher
          </p>
          <p>
            <span className="font-semibold text-white">Réponse rapide :</span>{" "}
            étude de besoin et retour sous 24 à 48h
          </p>
          <p>
            <span className="font-semibold text-white">Public :</span>{" "}
            entreprises, commerces, sites et événements
          </p>
        </div>
      </section>

      <section className="container-shell section-gap" id="services-home">
        <div className="mb-10 stagger-in">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#a8c5ea]">Services</p>
          <h2 className="title-font mt-3 text-4xl text-white sm:text-5xl">Prestations de sécurité</h2>
        </div>
        <div className="grid gap-0 md:grid-cols-2">
          {services.map((service, index) => (
            <article
              key={service.title}
              className={`stagger-in border-b border-white/10 py-6 pr-4 ${
                index % 3 === 1 ? "stagger-2" : index % 3 === 2 ? "stagger-3" : ""
              }`}
            >
              <h3 className="title-font text-2xl text-white">{service.title}</h3>
              <p className="mt-3 text-slate-300">{service.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container-shell section-gap">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#a8c5ea]">
              Une sécurité adaptée à votre environnement
            </p>
            <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3">
              {sectors.map((sector) => (
                <div key={sector} className="border-b border-white/10 pb-2 text-sm font-semibold text-slate-100">
                  {sector}
                </div>
              ))}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl">
            <Image
              src="/images/warsecur2.png"
              alt="Agent de sécurité WARABA en surveillance sur site professionnel"
              width={859}
              height={859}
              sizes="(min-width: 1024px) 38vw, 100vw"
              className="h-full w-full object-cover object-[55%_35%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050b17]/55 via-transparent to-transparent" />
          </div>
        </div>
      </section>

      <section className="container-shell section-gap">
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#a8c5ea]">Pourquoi WARABA SECURITY ?</p>
          <h2 className="title-font mt-3 text-4xl text-white sm:text-5xl">Confiance, rigueur, discrétion</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {pillars.map((item) => (
            <article key={item.title} className="border-t border-white/15 pt-5">
              <h3 className="title-font text-2xl text-white">{item.title}</h3>
              <p className="mt-3 text-slate-300">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container-shell section-gap">
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#a8c5ea]">Notre approche</p>
          <h2 className="title-font mt-3 text-4xl text-white sm:text-5xl">Un accompagnement en 4 étapes</h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_0.85fr] lg:items-stretch">
          <div className="grid gap-5 md:grid-cols-2">
            {approach.map((item) => (
              <article key={item.number} className="border-l border-[#3e6197] pl-4">
                <p className="title-font text-2xl text-[#a4c4ea]">{item.number}</p>
                <h3 className="title-font mt-4 text-2xl text-white">{item.title}</h3>
                <p className="mt-3 text-slate-300">{item.text}</p>
              </article>
            ))}
          </div>

          <div className="relative overflow-hidden rounded-2xl">
            <Image
              src="/images/warsecur3.png"
              alt="Agent de sécurité WARABA en contrôle et prévention"
              width={859}
              height={859}
              sizes="(min-width: 1024px) 33vw, 100vw"
              className="h-full min-h-[22rem] w-full object-cover object-[62%_35%]"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-[#050b17]/35" />
          </div>
        </div>
      </section>

      <section className="container-shell pb-24 pt-8" id="devis">
        <div className="bg-[radial-gradient(circle_at_top,_rgba(61,106,168,0.2),_rgba(8,14,28,0.92)_58%)] p-8 sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a9c8eb]">Besoin de sécurité ?</p>
          <h2 className="title-font mt-3 text-4xl text-white sm:text-5xl">Parlez-nous de votre besoin.</h2>
          <p className="mt-4 max-w-3xl text-slate-300">
            Laissez-nous les informations essentielles de votre site ou
            événement. Nous vous contactons rapidement pour une proposition
            adaptée.
          </p>
          <div className="mt-8">
            <QuoteForm />
          </div>
        </div>
      </section>
    </main>
  );
}
