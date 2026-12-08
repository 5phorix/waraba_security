import type { Metadata } from "next";
import Link from "next/link";
import QuoteForm from "@/components/quote-form";

export const metadata: Metadata = {
  title: "Demander un devis",
  description: "Demandez un devis de surveillance ou de gardiennage auprès de Waraba Security en Centre-Val de Loire.",
};

export default function DevisPage() {
  return (
    <main id="contenu" className="interior">
      <section className="interior-hero devis-hero">
        <div className="shell">
          <nav className="breadcrumb" aria-label="Fil d’Ariane"><Link href="/">Accueil</Link><span aria-hidden="true">/</span><span aria-current="page">Demander un devis</span></nav>
          <div className="interior-hero-grid">
            <div><p className="eyebrow"><span /> Demander un devis</p><h1>Parlons de votre<br /><em>besoin de sécurité.</em></h1><p className="interior-lead">Présentez-nous votre projet de surveillance ou de gardiennage en Centre-Val de Loire.</p></div>
          </div>
        </div>
      </section>

      <section id="devis" className="shell devis-section interior-section">
        <QuoteForm />
      </section>
    </main>
  );
}
