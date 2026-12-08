"use client";

import Link from "next/link";
import { MessageCircle, X } from "lucide-react";
import { useState } from "react";

const answers = {
  services: { title: "Quelles sont vos prestations ?", text: "Waraba Security propose des prestations de surveillance et de gardiennage assurées par des agents. Nous ne réalisons pas d’installation de caméras.", link: "/services", label: "Découvrir nos services" },
  zone: { title: "Où intervenez-vous ?", text: "Nous intervenons en Centre-Val de Loire. Présentez-nous votre projet et sa localisation pour étudier votre besoin.", link: "/devis#devis", label: "Présenter mon projet" },
  devis: { title: "Comment demander un devis ?", text: "Renseignez le formulaire avec les informations sur votre site et votre besoin. Notre équipe pourra ainsi étudier votre demande.", link: "/devis#devis", label: "Demander un devis" },
  contact: { title: "Comment vous contacter ?", text: "Vous pouvez nous écrire à contact@warabasecurity.fr ou utiliser notre formulaire.", link: "mailto:contact@warabasecurity.fr", label: "Nous écrire" },
} as const;

type Topic = keyof typeof answers;

export default function Assistant() {
  const [open, setOpen] = useState(false);
  const [topic, setTopic] = useState<Topic | null>(null);
  const answer = topic ? answers[topic] : null;

  return <div className="assistant">
    {open && <section className="assistant-panel" aria-label="Assistant d’orientation">
      <div className="assistant-header"><div><strong>Bonjour, bienvenue !</strong><span>Assistant d’orientation Waraba</span></div><button type="button" onClick={() => setOpen(false)} aria-label="Fermer l’assistant"><X size={20} /></button></div>
      <div className="assistant-body">
        <p>Je peux vous aider à trouver les premières informations. Choisissez une question :</p>
        <div className="assistant-options">{(Object.keys(answers) as Topic[]).map((key) => <button key={key} type="button" onClick={() => setTopic(key)} aria-pressed={topic === key}>{answers[key].title}</button>)}</div>
        {answer && <div className="assistant-answer" aria-live="polite"><strong>{answer.title}</strong><p>{answer.text}</p><Link href={answer.link} onClick={() => setOpen(false)}>{answer.label} →</Link></div>}
      </div>
    </section>}
    <button className="assistant-toggle" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Fermer l’assistant" : "Ouvrir l’assistant d’orientation"}><MessageCircle size={21} /><span>Besoin d’aide ?</span></button>
  </div>;
}
