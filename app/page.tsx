import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import HeroMedia from "@/components/hero-media";

export default function HomePage() {
  return (
    <main id="contenu">
      <section className="hero">
        <HeroMedia />
        <div className="shell hero-content">
          <p className="eyebrow hero-eyebrow"><span /> Waraba Security</p>
          <h1>Votre sécurité.<br /><em>Notre vigilance.</em></h1>
          <p className="hero-copy">Surveillance et gardiennage par des agents : une présence humaine attentive pour protéger vos sites, vos biens et vos équipes.</p>
          <div className="button-row">
            <Link href="/devis#devis" className="button">Parlons de votre besoin <ArrowRight size={17} /></Link>
            <Link href="/services" className="button button-outline">Découvrir nos services</Link>
          </div>
        </div>
      </section>

      <section className="about-section">
        <div className="shell about-grid">
          <div className="about-media"><div className="about-image"><video className="cover-video" autoPlay muted loop playsInline preload="metadata" poster="/images/warsecur1.jpg" aria-label="Extrait vidéo Waraba Security"><source src="/wara-home.mp4" type="video/mp4" /></video></div><div className="image-caption"><strong>La vigilance<br />avant tout.</strong></div></div>
          <div className="about-copy"><p className="eyebrow"><span /> Notre approche</p><h2>Une relation fondée<br /><em>sur la confiance.</em></h2><p>Chez Waraba Security, nous croyons qu’une sécurité efficace repose d’abord sur les femmes et les hommes qui la mettent en œuvre.</p><p>Vigilance, professionnalisme et discrétion guident notre accompagnement, au plus près des besoins de chaque client.</p><Link href="/a-propos" className="text-link">Découvrir notre entreprise <ArrowRight size={17} /></Link></div>
        </div>
      </section>

      <section className="section shell area-section"><div><p className="eyebrow"><span /> À vos côtés</p><h2>Votre partenaire en<br /><em>Centre-Val de Loire.</em></h2></div><div><Image src="/images/nouveaux/batiment_icon.png" alt="" width={96} height={96} className="area-icon" /><p>Vous recherchez une solution de surveillance ou de gardiennage dans la région ? Présentez-nous votre site et votre besoin pour étudier ensemble une réponse adaptée.</p><Link href="/devis#devis" className="text-link">Décrire mon projet <ArrowRight size={17} /></Link></div></section>

      <section className="cta-section"><div className="shell cta-inner"><div><p className="eyebrow"><span /> Parlons de votre projet</p><h2>Un besoin de sécurité ?<br /><em>Nous sommes à votre écoute.</em></h2><p>Quelques informations suffisent pour nous présenter votre besoin.</p></div><Link href="/devis#devis" className="button">Demander un devis <ArrowRight size={17} /></Link></div></section>
    </main>
  );
}
