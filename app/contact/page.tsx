import type { Metadata } from "next";

import QuoteForm from "@/components/quote-form";

export const metadata: Metadata = {
  title: "Contact | WARABA SECURITY",
  description:
    "Contactez WARABA SECURITY a Bourges pour votre besoin en securite privee, gardiennage et surveillance.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <main className="container-shell section-gap pb-24">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a8c5ea]">Contact</p>
      <h1 className="title-font mt-3 text-5xl text-white">WARABA SECURITY</h1>
      <p className="title-font mt-3 text-xl text-[#c7d8ef]">Securite privee • Gardiennage • Surveillance</p>
      <p className="mt-5 max-w-3xl text-slate-300">
        Une page de contact claire pour echanger sur votre besoin et obtenir un devis adapte.
      </p>

      <div id="devis" className="mt-10 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <QuoteForm />

        <aside className="border-l border-white/15 pl-6">
          <h2 className="title-font text-2xl text-white">Besoin de securite ?</h2>
          <p className="mt-4 text-slate-300">Parlez-nous de votre besoin.</p>

          <div className="mt-8 space-y-4 text-sm text-slate-300">
            <p><span className="font-semibold text-white">Zone :</span> Bourges et departement du Cher</p>
            <p><span className="font-semibold text-white">Cible :</span> Entreprises, commerces, entrepots, sites industriels, chantiers, evenements</p>
            <p><span className="font-semibold text-white">Delai :</span> Retour rapide apres reception de la demande</p>
          </div>

          <div className="mt-10 border-t border-white/15 pt-4">
            <p className="text-xs uppercase tracking-[0.15em] text-[#afcbea]">Reseaux sociaux</p>
            <p className="mt-2 text-sm text-slate-300">Ajoutez ici vos liens des qu ils sont disponibles.</p>
          </div>
        </aside>
      </div>
    </main>
  );
}
