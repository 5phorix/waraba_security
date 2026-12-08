import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, CalendarDays, HardHat, Music2, ShoppingCart, Warehouse } from "lucide-react";

export const metadata: Metadata = {
  title: "Nos services",
  description: "Gardiennage et surveillance en Centre-Val de Loire : événementiel, nightclubs, commerces, entreprises, entrepôts et chantiers.",
};

const services = [
  {
    title: "Gardiennage",
    description: "Une présence humaine sur votre site pour veiller sur vos locaux, vos biens et les personnes, tout en contribuant à la prévention des risques.",
    image: "/images/nouveaux/agent_icon.png",
  },
  {
    title: "Surveillance",
    description: "Des agents attentifs aux espaces et aux situations inhabituelles, avec une présence adaptée aux contraintes de votre site.",
    image: "/images/nouveaux/eye_icon.png",
  },
];

const interventionAreas = [
  { icon: CalendarDays, title: "Événementiel", description: "Une présence attentive auprès des équipes et du public lors de vos événements." },
  { icon: Music2, title: "Nightclubs & lieux festifs", description: "Vigilance et présence adaptées aux établissements et à leur public." },
  { icon: ShoppingCart, title: "Supermarchés & commerces", description: "Surveillance des espaces de vente et vigilance au quotidien." },
  { icon: Building2, title: "Entreprises", description: "Une présence adaptée à vos locaux, à vos équipes et à votre activité." },
  { icon: Warehouse, title: "Entrepôts", description: "Vigilance sur les espaces de stockage et les accès au site." },
  { icon: HardHat, title: "Chantiers", description: "Présence sur site et attention portée aux équipements et aux accès." },
];

export default function ServicesPage() {
  return (
    <main id="contenu" className="interior services-page">
      <section className="interior-hero services-hero">
        <div className="services-hero-image" aria-hidden="true">
          <Image
            src="/images/nouveaux/security-emblem.png"
            alt=""
            fill
            sizes="100vw"
            priority
            className="services-hero-background"
          />
        </div>
        <div className="shell">
          <nav className="breadcrumb" aria-label="Fil d’Ariane"><Link href="/">Accueil</Link><span aria-hidden="true">/</span><span aria-current="page">Nos services</span></nav>
          <div className="interior-hero-grid">
            <div>
              <p className="eyebrow"><span /> Nos services</p>
              <h1>La vigilance humaine,<br /><em>au cœur de nos missions.</em></h1>
              <p className="interior-lead">Surveillance et gardiennage : des agents présents à vos côtés pour veiller sur ce qui compte.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="prestations" className="shell interior-section">
        <div className="interior-section-heading"><div><p className="eyebrow"><span /> Nos expertises</p><h2>Une présence adaptée<br /><em>à vos besoins.</em></h2></div></div>
        <div className="service-expertise-list">
          {services.map(({ title, description, image }) => (
            <article key={title} className="service-expertise-card">
              <Image src={image} alt="" width={112} height={112} className="service-expertise-icon" />
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="service-interventions-section">
        <div className="shell">
          <div className="service-interventions-heading">
            <h2>Des environnements différents,<br /><em>une présence adaptée.</em></h2>
            <p>De l’événementiel aux sites professionnels, nous adaptons nos prestations aux contraintes de chaque lieu. D’autres environnements peuvent être étudiés selon votre besoin.</p>
          </div>
          <div className="service-interventions-grid">
            {interventionAreas.map(({ icon: Icon, title, description }) => (
              <article key={title} className="service-intervention-card">
                <Icon size={28} strokeWidth={1.5} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section"><div className="shell cta-inner"><div><p className="eyebrow"><span /> Une solution adaptée</p><h2>Parlons de votre <em>besoin.</em></h2><p>Décrivez-nous votre environnement et votre projet.</p></div><Link href="/devis#devis" className="button">Demander un devis <ArrowRight size={17} /></Link></div></section>
    </main>
  );
}
