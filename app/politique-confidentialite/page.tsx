import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Politique de confidentialité" };

export default function PrivacyPage() {
  return (
    <main id="contenu" className="interior">
      <div className="shell legal-layout">
        <nav className="breadcrumb" aria-label="Fil d’Ariane"><Link href="/">Accueil</Link><span aria-hidden="true">/</span><span aria-current="page">Confidentialité</span></nav>
        <div className="legal-heading"><p className="eyebrow"><span /> Vos données</p><h1>Politique de <em>confidentialité.</em></h1><p>Comment les informations transmises par le formulaire sont utilisées.</p></div>
        <div className="legal-content">
          <section><span className="legal-number">01 /</span><div><h2>Votre demande</h2><p>Les informations transmises dans le formulaire sont utilisées pour traiter et suivre votre demande de devis. Elles comprennent votre nom, vos coordonnées, les informations sur votre entreprise et votre besoin.</p><p>Ne transmettez pas de données sensibles dans le formulaire.</p></div></section>
          <section><span className="legal-number">02 /</span><div><h2>Traitement des informations</h2><p>Les demandes sont stockées dans Supabase et une notification est envoyée à Waraba Security via Resend.</p><p>Les informations relatives au responsable de traitement, à la durée de conservation et aux éventuels transferts doivent être précisées avant la mise en ligne.</p></div></section>
          <section><span className="legal-number">03 /</span><div><h2>Vos droits</h2><p>Pour exercer vos droits sur vos données, contactez <a href="mailto:contact@warabasecurity.fr">contact@warabasecurity.fr</a>.</p><p>Consultez également les <Link href="/mentions-legales">mentions légales</Link>.</p></div></section>
        </div>
      </div>
    </main>
  );
}
