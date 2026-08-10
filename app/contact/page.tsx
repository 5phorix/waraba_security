import type { Metadata } from "next";
import { CheckCircle2, Clock3, MapPin, ShieldCheck } from "lucide-react";

import QuoteForm from "@/components/quote-form";

export const metadata: Metadata = {
  title: "Contact | WARABA SECURITY",
  description:
    "Contactez WARABA SECURITY à Bourges pour votre besoin en sécurité privée, gardiennage et surveillance.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact | WARABA SECURITY",
    description:
      "Présentez votre besoin en sécurité privée, gardiennage ou surveillance. Réponse rapide pour les professionnels à Bourges et dans le Cher.",
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <main className="container-shell section-gap pb-24">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a8c5ea]">Contact</p>
      <h1 className="title-font mt-3 text-5xl text-white">Parlons de votre besoin</h1>
      <p className="title-font mt-3 text-xl text-[#c7d8ef]">Sécurité privée • Gardiennage • Surveillance</p>
      <p className="mt-5 max-w-3xl text-slate-300">
        Décrivez votre besoin en quelques lignes : nous revenons vers vous
        rapidement avec une réponse adaptée à votre contexte.
      </p>

      <div className="mt-8 grid gap-3 sm:grid-cols-3">
        <article className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
          <p className="flex items-center gap-2 text-sm font-semibold text-white">
            <MapPin size={16} className="text-[#a8c5ea]" />
            Zone d&apos;intervention
          </p>
          <p className="mt-2 text-sm text-slate-300">Bourges et département du Cher</p>
        </article>
        <article className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
          <p className="flex items-center gap-2 text-sm font-semibold text-white">
            <Clock3 size={16} className="text-[#a8c5ea]" />
            Délai de retour
          </p>
          <p className="mt-2 text-sm text-slate-300">Retour sous 24 à 48h après réception</p>
        </article>
        <article className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
          <p className="flex items-center gap-2 text-sm font-semibold text-white">
            <ShieldCheck size={16} className="text-[#a8c5ea]" />
            Public accompagné
          </p>
          <p className="mt-2 text-sm text-slate-300">Entreprises, commerces, sites et événements</p>
        </article>
      </div>

      <div id="devis" className="mt-10 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <QuoteForm />

        <aside className="space-y-6 border-l border-white/15 pl-6">
          <h2 className="title-font text-2xl text-white">Pourquoi nous contacter ?</h2>
          <p className="text-slate-300">
            Nous analysons votre environnement, vos contraintes et votre niveau
            de besoin pour proposer une réponse claire et réaliste.
          </p>

          <ul className="space-y-4 text-sm text-slate-300">
            {[
              "Échange orienté terrain et besoins réels",
              "Proposition adaptée à votre activité",
              "Approche professionnelle, discrète et préventive",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#a8c5ea]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </main>
  );
}
