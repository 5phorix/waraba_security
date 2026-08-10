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
    description: "Une presence attentive pour contribuer a la prevention des risques.",
  },
  {
    title: "Securite des sites",
    description:
      "Solutions adaptees aux entreprises, commerces, entrepots, bureaux, chantiers et sites professionnels.",
  },
  {
    title: "Securite evenementielle",
    description: "Accompagnement pour contribuer a la securisation des evenements.",
  },
  {
    title: "Controle et prevention",
    description: "Vigilance, controle des acces et prevention des situations a risque.",
  },
];

const sectors = [
  "Entreprises",
  "Commerces",
  "Entrepots",
  "Sites industriels",
  "Bureaux",
  "Chantiers",
  "Evenements",
  "Coproprietes",
];

const pillars = [
  {
    title: "Vigilance",
    text: "Une attention constante portee a votre environnement.",
  },
  {
    title: "Professionnalisme",
    text: "Une approche serieuse et adaptee aux exigences de chaque mission.",
  },
  {
    title: "Reactivite",
    text: "Une organisation orientee vers les besoins du client.",
  },
  {
    title: "Discretion",
    text: "Une presence professionnelle qui s integre naturellement a votre environnement.",
  },
];

const approach = [
  { number: "01", title: "Ecouter", text: "Comprendre vos besoins." },
  { number: "02", title: "Analyser", text: "Identifier les contraintes et les risques." },
  { number: "03", title: "Proposer", text: "Construire une solution adaptee." },
  {
    number: "04",
    title: "Accompagner",
    text: "Assurer un suivi professionnel de la prestation.",
  },
];

export const metadata: Metadata = {
  title: "WARABA SECURITY | Votre securite. Notre vigilance.",
  description:
    "Des solutions professionnelles de securite, de gardiennage et de surveillance adaptees a vos besoins a Bourges.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <main>
      <section className="container-shell section-gap">
        <div className="grid gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:items-center">
          <div className="stagger-in">
            <p className="inline-flex rounded-full border border-[#2b4e7f] bg-[#0e1a33] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#b6cdef]">
              Securite privee • Gardiennage • Surveillance
            </p>
            <h1 className="title-font mt-6 text-5xl leading-[0.95] text-white sm:text-6xl lg:text-7xl">
              WARABA SECURITY
            </h1>
            <p className="title-font mt-4 text-2xl text-[#cedef3] sm:text-3xl">
              Votre securite. Notre vigilance.
            </p>
            <p className="mt-6 max-w-2xl text-lg text-slate-300">
              Des solutions professionnelles de securite, de gardiennage et de surveillance adaptees a vos besoins.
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
                Decouvrir nos services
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
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050b17]/65 via-transparent to-transparent" />
              <p className="absolute bottom-4 left-4 bg-[#081327]/55 px-3 py-1 text-xs tracking-[0.08em] text-slate-100">
                Presence professionnelle et rassurante
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-shell section-gap" id="services-home">
        <div className="mb-10 stagger-in">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#a8c5ea]">Services</p>
          <h2 className="title-font mt-3 text-4xl text-white sm:text-5xl">Prestations de securite</h2>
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
              Une securite adaptee a votre environnement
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
              alt="Agent de securite WARABA en surveillance sur site professionnel"
              width={859}
              height={859}
              className="h-full w-full object-cover object-[55%_35%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050b17]/55 via-transparent to-transparent" />
          </div>
        </div>
      </section>

      <section className="container-shell section-gap">
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#a8c5ea]">Pourquoi WARABA SECURITY ?</p>
          <h2 className="title-font mt-3 text-4xl text-white sm:text-5xl">Confiance, rigueur, discretion</h2>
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
          <h2 className="title-font mt-3 text-4xl text-white sm:text-5xl">Un accompagnement en 4 etapes</h2>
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
              alt="Agent de securite WARABA en controle et prevention"
              width={859}
              height={859}
              className="h-full min-h-[22rem] w-full object-cover object-[62%_35%]"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-[#050b17]/35" />
          </div>
        </div>
      </section>

      <section className="container-shell pb-24 pt-8" id="devis">
        <div className="bg-[radial-gradient(circle_at_top,_rgba(61,106,168,0.2),_rgba(8,14,28,0.92)_58%)] p-8 sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a9c8eb]">Besoin de securite ?</p>
          <h2 className="title-font mt-3 text-4xl text-white sm:text-5xl">Parlez-nous de votre besoin.</h2>
          <p className="mt-4 max-w-3xl text-slate-300">
            Laissez-nous les informations essentielles de votre site ou evenement. Nous vous contactons rapidement pour une proposition adaptee.
          </p>
          <div className="mt-8">
            <QuoteForm />
          </div>
        </div>
      </section>
    </main>
  );
}
