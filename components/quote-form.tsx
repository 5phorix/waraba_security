"use client";

import { FormEvent, useMemo, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Loader2,
  ShieldCheck,
} from "lucide-react";

const services = [
  "Gardiennage",
  "Surveillance",
  "Sécurité des sites",
  "Sécurité événementielle",
  "Contrôle et prévention",
];

type Feedback = {
  type: "ok" | "error";
  message: string;
} | null;

export default function QuoteForm() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState(services[0]);
  const [location, setLocation] = useState("Bourges");
  const [message, setMessage] = useState("");

  const [startedAt] = useState(() => Date.now());
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<Feedback>(null);

  const isValid = useMemo(() => {
    return (
      name.trim().length > 1 &&
      email.trim().length > 4 &&
      message.trim().length >= 20
    );
  }, [name, email, message]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!isValid) {
      setFeedback({
        type: "error",
        message:
          "Merci de compléter les champs requis. Votre message doit contenir au moins 20 caractères.",
      });

      return;
    }

    setFeedback(null);
    setLoading(true);

    try {
      const response = await fetch("/api/devis", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          company,
          phone,
          email,
          service,
          location,
          message,
          startedAt,
        }),
      });

      const result = (await response.json()) as {
        success: boolean;
        error?: string;
      };

      if (!response.ok || !result.success) {
        throw new Error(
          result.error || "Une erreur est survenue lors de l'envoi."
        );
      }

      setFeedback({
        type: "ok",
        message:
          "Votre demande de devis a bien été envoyée. Nous revenons vers vous rapidement.",
      });

      setName("");
      setCompany("");
      setPhone("");
      setEmail("");
      setService(services[0]);
      setLocation("Bourges");
      setMessage("");
    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : "Une erreur inattendue est survenue.";

      setFeedback({
        type: "error",
        message: errorMessage,
      });
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-[#07111f] px-4 py-3.5 text-sm text-white placeholder:text-slate-600 outline-none transition duration-300 focus:border-blue-300/50 focus:bg-[#0a1728] focus:ring-4 focus:ring-blue-400/5";

  const labelClass =
    "block text-sm font-medium text-slate-200";

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.025]"
    >
      {/* TOP DECORATION */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-300/60 to-transparent" />

      <div className="p-6 sm:p-8 lg:p-10">
        {/* HEADER */}
        <div className="flex items-start gap-4 border-b border-white/10 pb-8">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/10 text-blue-300">
            <ShieldCheck size={23} strokeWidth={1.7} />
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-300">
              Demande de devis
            </p>

            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Parlons de votre besoin.
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-400">
              Quelques informations nous permettront de mieux comprendre
              votre demande.
            </p>
          </div>
        </div>

        {/* FORM FIELDS */}
        <div className="mt-8">
          <div className="grid gap-5 sm:grid-cols-2">
            {/* NAME */}
            <label className={labelClass}>
              <span className="mb-2 block">
                Nom <span className="text-blue-300">*</span>
              </span>

              <input
                required
                autoComplete="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Votre nom"
                className={inputClass}
              />
            </label>

            {/* COMPANY */}
            <label className={labelClass}>
              <span className="mb-2 block">Entreprise</span>

              <input
                autoComplete="organization"
                value={company}
                onChange={(event) => setCompany(event.target.value)}
                placeholder="Nom de votre entreprise"
                className={inputClass}
              />
            </label>

            {/* PHONE */}
            <label className={labelClass}>
              <span className="mb-2 block">Téléphone</span>

              <input
                type="tel"
                autoComplete="tel"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                placeholder="06 00 00 00 00"
                className={inputClass}
              />
            </label>

            {/* EMAIL */}
            <label className={labelClass}>
              <span className="mb-2 block">
                Email <span className="text-blue-300">*</span>
              </span>

              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="vous@entreprise.fr"
                className={inputClass}
              />
            </label>

            {/* SERVICE */}
            <label className={labelClass}>
              <span className="mb-2 block">Service recherché</span>

              <select
                value={service}
                onChange={(event) => setService(event.target.value)}
                className={`${inputClass} cursor-pointer appearance-none`}
              >
                {services.map((item) => (
                  <option
                    key={item}
                    value={item}
                    className="bg-[#07111f]"
                  >
                    {item}
                  </option>
                ))}
              </select>
            </label>

            {/* LOCATION */}
            <label className={labelClass}>
              <span className="mb-2 block">Localisation</span>

              <input
                value={location}
                onChange={(event) => setLocation(event.target.value)}
                placeholder="Ville ou secteur"
                className={inputClass}
              />
            </label>
          </div>

          {/* MESSAGE */}
          <label className={`${labelClass} mt-5`}>
            <div className="mb-2 flex items-center justify-between gap-4">
              <span>
                Votre besoin <span className="text-blue-300">*</span>
              </span>

              <span
                className={`text-xs ${
                  message.length >= 20
                    ? "text-emerald-300"
                    : "text-slate-600"
                }`}
              >
                {message.length}/20 min.
              </span>
            </div>

            <textarea
              required
              minLength={20}
              rows={6}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Décrivez votre besoin de sécurité privée, de gardiennage ou de surveillance..."
              className={`${inputClass} resize-none`}
            />
          </label>
        </div>

        {/* FEEDBACK */}
        {feedback && (
          <div
            role="alert"
            className={`mt-6 flex items-start gap-3 rounded-2xl border px-4 py-4 text-sm leading-6 ${
              feedback.type === "ok"
                ? "border-emerald-400/20 bg-emerald-400/5 text-emerald-200"
                : "border-red-400/20 bg-red-400/5 text-red-200"
            }`}
          >
            {feedback.type === "ok" && (
              <CheckCircle2
                size={18}
                className="mt-0.5 shrink-0"
              />
            )}

            <span>{feedback.message}</span>
          </div>
        )}

        {/* FOOTER */}
        <div className="mt-8 flex flex-col gap-5 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-sm text-xs leading-5 text-slate-500">
            Les informations transmises servent uniquement à traiter
            votre demande de contact et de devis.
          </p>

          <button
            type="submit"
            disabled={loading}
            className="group inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-white px-6 py-3.5 text-xs font-bold uppercase tracking-[0.08em] text-[#07111f] transition duration-300 hover:bg-blue-100 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2
                  size={16}
                  className="animate-spin"
                />
                Envoi en cours...
              </>
            ) : (
              <>
                Demander un devis

                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
