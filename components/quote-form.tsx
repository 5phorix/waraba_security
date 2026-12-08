"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { ArrowRight } from "lucide-react";

type Feedback = { type: "success" | "warning" | "error"; message: string } | null;

export default function QuoteForm() {
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<Feedback>(null);
  const startedAt = useRef(0);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setLoading(true);
    setFeedback(null);
    try {
      const response = await fetch("/api/devis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, startedAt: startedAt.current }),
      });
      const result: { success: boolean; notificationSent?: boolean; error?: string } = await response.json();
      if (!response.ok || !result.success) throw new Error(result.error || "L’envoi a échoué. Veuillez réessayer.");
      setFeedback(result.notificationSent
        ? { type: "success", message: "Votre demande a bien été transmise. Merci pour votre confiance." }
        : { type: "warning", message: "Votre demande a été enregistrée, mais la notification n’a pas pu être envoyée. Merci de nous contacter à contact@warabasecurity.fr." });
      form.reset();
      startedAt.current = Date.now();
    } catch (error) {
      setFeedback({ type: "error", message: error instanceof Error ? error.message : "L’envoi a échoué. Veuillez réessayer." });
    } finally {
      setLoading(false);
    }
  }

  return <form className="quote-form" onSubmit={submit}>
    <p className="eyebrow"><span /> Votre projet</p><h2>Demander un devis</h2><p>Les champs marqués d’un * sont obligatoires.</p>
    <div className="form-grid">
      <label>Nom et prénom *<input name="name" required minLength={2} maxLength={120} autoComplete="name" /></label>
      <label>Entreprise<input name="company" maxLength={120} autoComplete="organization" /></label>
      <label>E-mail *<input name="email" type="email" required maxLength={160} autoComplete="email" /></label>
      <label>Téléphone<input name="phone" type="tel" maxLength={30} autoComplete="tel" /></label>
      <label>Prestation souhaitée *<select name="service" required defaultValue=""><option value="" disabled>Choisir une prestation</option><option>Gardiennage</option><option>Surveillance</option><option>Gardiennage et surveillance</option></select></label>
      <label>Ville du site *<input name="location" required maxLength={120} /></label>
    </div>
    <label>Votre besoin *<textarea name="message" rows={5} required minLength={20} maxLength={3000} placeholder="Décrivez votre site, vos besoins et, si vous les connaissez, les dates et horaires souhaités." /></label>
    <div className="honeypot" aria-hidden="true"><label>Ne pas remplir<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
    <p className="form-privacy">Vos informations sont utilisées pour traiter votre demande. Consultez notre <Link href="/politique-confidentialite">politique de confidentialité</Link>.</p>
    {feedback && <p className={`feedback feedback-${feedback.type}`} role="status">{feedback.message}</p>}
    <button className="button" disabled={loading} type="submit">{loading ? "Envoi en cours…" : "Envoyer ma demande"} <ArrowRight size={17} /></button>
  </form>;
}
