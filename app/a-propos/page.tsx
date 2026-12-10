import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Eye, Handshake, ShieldCheck, Star, Zap } from "lucide-react";

export const metadata: Metadata = {
  title: "Notre entreprise",
  description: "Implantée en Centre-Val de Loire, Waraba Security accompagne les professionnels avec des prestations de surveillance et de gardiennage.",
  alternates: { canonical: "/a-propos" },
  openGraph: {
    title: "Notre entreprise | Waraba Security",
    description: "Découvrez l’engagement de Waraba Security auprès des professionnels en Centre-Val de Loire.",
    url: "https://waraba-security.fr/a-propos",
    siteName: "Waraba Security",
    locale: "fr_FR",
    type: "website",
  },
};

const values = [
  { icon: ShieldCheck, title: "Professionnalisme", description: "Des prestations sérieuses, rigoureuses et conformes aux exigences du métier." },
  { icon: Eye, title: "Vigilance", description: "Anticiper les risques et rester attentifs à chaque situation." },
  { icon: Zap, title: "Réactivité", description: "Réagir avec efficacité face aux imprévus." },
  { icon: Handshake, title: "Confiance", description: "Construire une relation durable, fondée sur l’écoute et la transparence." },
  { icon: Star, title: "Engagement", description: "Mettre tout en œuvre pour répondre aux attentes de nos clients et partenaires." },
];

export default function AboutPage() {
  return (
    <main id="contenu" className="about-page">
      <section className="about-opening">
        <div className="shell about-opening-grid">
          <div className="about-opening-copy">
            <h1>Votre sécurité,<br /><em>notre engagement.</em></h1>
            <p>Implantée en Centre-Val de Loire, Waraba Security est spécialisée dans la sécurité et la protection des biens et des personnes.</p>
            <p>Des solutions fiables, adaptées à vos besoins, avec un accompagnement professionnel et de proximité.</p>
            <Link href="/devis#devis" className="button">Demander un devis <ArrowRight size={17} /></Link>
          </div>
          <figure className="about-opening-image">
            <Image
              src="/images/security.webp"
              alt="Agent de sécurité Waraba Security en surveillance"
              fill
              sizes="(max-width: 800px) 100vw, 55vw"
              priority
              className="about-opening-photo"
            />
          </figure>
        </div>
      </section>

      <section className="shell about-manifesto">
        <div className="about-manifesto-heading">
          <span aria-hidden="true">“</span>
          <h2>Le mot<br /><em>du gérant.</em></h2>
        </div>
        <div className="about-manifesto-copy">
          <p>En Centre-Val de Loire, nous accompagnons les professionnels, les entreprises et les organisateurs avec des solutions de sécurité adaptées à leurs besoins.</p>
          <p>Chaque mission commence par l’écoute et l’analyse du site. La vigilance, la réactivité et le sens des responsabilités guident notre engagement, avec une ambition : contribuer à votre tranquillité et bâtir une relation de confiance.</p>
          <Link href="/services" className="text-link">Découvrir nos services <ArrowRight size={17} /></Link>
        </div>
      </section>

      <section className="about-values-section">
        <div className="shell about-values-inner">
          <div className="about-values-heading">
            <h2>Des valeurs fortes<br /><em>au cœur de nos actions.</em></h2>
            <p>La vigilance, la réactivité et le sens des responsabilités guident chacune de nos interventions.</p>
          </div>
          <div className="about-values-list">
            {values.map(({ icon: Icon, title, description }, index) => (
              <article key={title}>
                <span className="about-value-number">0{index + 1}</span>
                <Icon size={28} strokeWidth={1.4} aria-hidden="true" />
                <div><h3>{title}</h3><p>{description}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-ambition-section">
        <div className="shell about-ambition-inner">
          <h2>Notre ambition :<br /><em>votre tranquillité.</em></h2>
          <div>
            <p>Parce que votre sécurité ne doit jamais être laissée au hasard, nous nous engageons à agir avec sérieux, disponibilité et professionnalisme.</p>
            <p>Nous souhaitons devenir un partenaire de confiance en Centre-Val de Loire.</p>
            <p className="about-signature">Waraba Security, la sécurité avant tout, la confiance au quotidien.</p>
          </div>
          <Link href="/devis#devis" className="button">Demander un devis <ArrowRight size={17} /></Link>
        </div>
      </section>
    </main>
  );
}
