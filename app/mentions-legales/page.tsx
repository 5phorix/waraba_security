import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mentions legales | WARABA SECURITY",
  description: "Informations legales de WARABA SECURITY.",
  alternates: {
    canonical: "/mentions-legales",
  },
};

export default function MentionsLegalesPage() {
  return (
    <main className="container-shell section-gap pb-24">
      <div className="rounded-3xl border border-white/10 bg-[#0a1120] p-8 sm:p-10">
        <h1 className="title-font text-4xl text-white sm:text-5xl">Mentions legales</h1>
        <p className="mt-6 text-slate-300">
          Cette page est reservee aux informations juridiques detaillees de WARABA SECURITY.
        </p>

        <section className="mt-8 space-y-5 text-slate-300">
          <p>
            <strong className="text-white">Editeur du site :</strong> WARABA SECURITY
          </p>
          <p>
            <strong className="text-white">Activite :</strong> Securite privee • Gardiennage • Surveillance
          </p>
          <p>
            <strong className="text-white">Adresse :</strong> Bourges, France
          </p>
          <p>
            <strong className="text-white">Contact :</strong> A completer
          </p>
          <p>
            <strong className="text-white">Directeur de publication :</strong> A completer
          </p>
          <p>
            <strong className="text-white">Hebergeur :</strong> A completer
          </p>
        </section>
      </div>
    </main>
  );
}
