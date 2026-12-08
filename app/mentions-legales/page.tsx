import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Mentions légales" };

export default function LegalPage() {
  return (
    <main id="contenu" className="interior">
      <div className="shell legal-layout">
        <nav className="breadcrumb" aria-label="Fil d’Ariane"><Link href="/">Accueil</Link><span aria-hidden="true">/</span><span aria-current="page">Mentions légales</span></nav>
        <div className="legal-heading"><p className="eyebrow"><span /> Informations</p><h1>Mentions <em>légales.</em></h1><p>Les informations relatives au site Waraba Security.</p></div>
        <div className="legal-content">
          <section><span className="legal-number">01 /</span><div><h2>Éditeur du site</h2><p>Waraba Security<br />Activité : surveillance et gardiennage par des agents.</p><p>Contact : <a href="mailto:contact@warabasecurity.fr">contact@warabasecurity.fr</a></p></div></section>
          <section><span className="legal-number">02 /</span><div><h2>Informations à compléter</h2><p>L’adresse, l’immatriculation, l’autorisation CNAPS, le directeur de publication et l’hébergeur doivent être renseignés avant la mise en ligne.</p></div></section>
          <section><span className="legal-number">03 /</span><div><h2>Vos données personnelles</h2><p>Pour en savoir plus sur le traitement des informations transmises, consultez notre <Link href="/politique-confidentialite">politique de confidentialité</Link>.</p></div></section>
        </div>
      </div>
    </main>
  );
}
