import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Politique de confidentialite | WARABA SECURITY",
  description: "Politique de confidentialite de WARABA SECURITY.",
  alternates: {
    canonical: "/politique-confidentialite",
  },
};

export default function PolitiqueConfidentialitePage() {
  return (
    <main className="container-shell section-gap pb-24">
      <div className="rounded-3xl border border-white/10 bg-[#1a2b45] p-8 sm:p-10">
        <h1 className="title-font text-4xl text-white sm:text-5xl">Politique de confidentialite</h1>
        <p className="mt-6 text-slate-200">
          WARABA SECURITY accorde une importance particuliere a la protection des donnees personnelles.
        </p>

        <section className="mt-8 space-y-5 text-slate-200">
          <p>
            Les donnees transmises via les formulaires sont utilisees uniquement pour traiter les demandes de contact et de devis.
          </p>
          <p>
            Les informations collectees peuvent inclure : nom, entreprise, telephone, email, service recherche, localisation et message.
          </p>
          <p>
            Ces donnees sont conservees pendant une duree proportionnee au suivi de la demande, puis supprimees.
          </p>
          <p>
            Vous pouvez demander l acces, la rectification ou la suppression de vos donnees via le canal de contact de la societe.
          </p>
        </section>
      </div>
    </main>
  );
}
