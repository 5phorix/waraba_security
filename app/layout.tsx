import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import Assistant from "@/components/assistant";

export const metadata: Metadata = {
  metadataBase: new URL("https://waraba-security.fr"),
  title: { default: "Waraba Security | Surveillance et gardiennage", template: "%s | Waraba Security" },
  description: "Waraba Security accompagne vos besoins en surveillance et gardiennage par des agents en Centre-Val de Loire.",
  openGraph: {
    title: "Waraba Security | Surveillance et gardiennage",
    description: "Une présence humaine pour veiller sur vos sites en Centre-Val de Loire.",
    locale: "fr_FR",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>
        <a className="skip-link" href="#contenu">Aller au contenu</a>
        <SiteHeader />
        {children}
        <SiteFooter />
        <Assistant />
      </body>
    </html>
  );
}
